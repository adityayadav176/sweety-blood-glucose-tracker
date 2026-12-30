import { AsyncHandler } from './../utils/AsyncHandler.js';
import { ApiError } from './../utils/ApiError.js';
import { ApiResponse } from './../utils/ApiResponse.js';
import {pool} from "../config/db.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import { ACCESS_TOKEN_EXPIRY, ACCESS_TOKEN_SECRET, NODE_ENV, REFRESH_TOKEN_EXPIRY, REFRESH_TOKEN_SECRET } from '../envVariables.js';

const loginUser = AsyncHandler(async(req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        throw new ApiError(400, "All Fields Are Required");
    }

    const user = await pool.query(
        "SELECT id, name, email, password, role, created_at FROM users WHERE email = $1",
        [email.trim().toLowerCase()]
    );

    if(user.rows.length === 0) {
        throw new ApiError(404, "User Not Found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.rows[0].password)

    if(!isPasswordValid) {
        throw new ApiError(401, "Invalid Credentials");
    }

    const accessToken = jwt.sign(
        {id: user.rows[0].id},
        ACCESS_TOKEN_SECRET,
        {expiresIn: ACCESS_TOKEN_EXPIRY}
    )

    const refreshToken = jwt.sign(
        {id: user.rows[0].id},
        REFRESH_TOKEN_SECRET,
        {expiresIn: REFRESH_TOKEN_EXPIRY}
    )

    const token_hash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    await pool.query(
        "INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, NOW() + INTERVAL '30 days')",
        [user.rows[0].id, token_hash]
    )

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60 * 1000
    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 30 * 24 * 60 * 60 * 1000
    })

    const {password: _, ...safeUser} = user.rows[0];

    return res.status(200).json(
        new ApiResponse(200, "Login Successfully", safeUser)
    )
});

const signupUser = AsyncHandler(async(req, res) => {
    const {name, email, password, role} = req.body;

    if(!name || !email || !password) {
        throw new ApiError(400, "All Fields Are Required");
    }

    if (password.length < 8) {
        throw new ApiError(400, "Password must be at least 8 characters");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [normalizedEmail]   
    )

    if(existingUser.rows.length > 0) {
        throw new ApiError(409, "User Already Exists. Please Login");
    }

    const allowedRoles = ['user', 'doctor'];

    if(!allowedRoles.includes(role)) {
        throw new ApiError(400, "Invalid role");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role`,
        [name, normalizedEmail, hashedPassword, role]   
    );

    return res.status(201).json(
        new ApiResponse(201, "User Created Successfully", result.rows[0])
    )
});

const logoutUser = AsyncHandler(async(req, res) => {
    const userId = req.user?.id;
    const refreshToken = req.cookies?.refreshToken;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    if(refreshToken) {
        const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex")
        await pool.query(
            `DELETE FROM refresh_tokens WHERE user_id = $1 AND token_hash = $2`,
            [userId, tokenHash]
        )
    }

    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: NODE_ENV === "production",
        sameSite: "lax",
    })

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: NODE_ENV === "production",
        sameSite: "lax",
    })

    return res.status(200).json(
        new ApiResponse(200, "User Logged Out Successfully", {})
    )
});

const refreshAccessToken = AsyncHandler(async(req, res) => {
    const refreshToken = req?.cookies?.refreshToken;

    if(!refreshToken) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    let decoded;

    try {
        decoded = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    } catch (error) {
        throw new ApiError(401, "Invalid or expired refresh token");
    }

    const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const storedToken  = await pool.query(
        "SELECT user_id FROM refresh_tokens WHERE user_id = $1 AND token_hash = $2 AND expires_at > NOW()",
        [decoded.id, tokenHash]
    )

    if(storedToken.rows.length === 0 || String(storedToken.rows[0].user_id) !== String(decoded.id)) {
        throw new ApiError(401, "Invalid refresh token")
    }

    const newAccessToken = jwt.sign(
        {id: decoded.id},
        ACCESS_TOKEN_SECRET,
        {expiresIn: ACCESS_TOKEN_EXPIRY}
    )

    res.cookie("accessToken", newAccessToken, {
        sameSite: "lax",
        secure: NODE_ENV === "production",
        maxAge: 15 * 60 * 1000,
        httpOnly: true,
    })

    return res.status(200).json(
        new ApiResponse(200, "Access token refreshed successfully", {})
    )

});

const fetchUser = AsyncHandler(async(req, res) => {
    const user = req?.user;

    if(!user) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    return res.status(200).json(
        new ApiResponse(200, "Fetching user successfully", user)
    )
});

export {
    loginUser,
    signupUser,
    logoutUser,
    refreshAccessToken,
    fetchUser
}