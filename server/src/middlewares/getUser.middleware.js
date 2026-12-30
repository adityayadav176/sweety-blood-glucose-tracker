import { pool } from './../config/db.js';
import { AsyncHandler } from './../utils/AsyncHandler.js';
import { ApiError } from './../utils/ApiError.js';
import { ACCESS_TOKEN_SECRET } from '../envVariables.js';
import jwt from "jsonwebtoken";

export const getUser = AsyncHandler(async(req, res, next) => {
    const accessToken = req.cookies?.accessToken;

    if(!accessToken) {
        throw new ApiError(401, "Access token missing")
    }

    let decodedToken;

    try {
        decodedToken = jwt.verify(accessToken, ACCESS_TOKEN_SECRET);
    } catch (error) {
        throw new ApiError(401, "Invalid or expired accessToken")
    }

    const userId = decodedToken.id;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    const user = await pool.query(
        "SELECT id, name, email, role, created_at FROM users WHERE id = $1",
        [userId]
    );

    if(user.rows.length === 0) {
        throw new ApiError(404, "User Not found");
    }

    req.user = user.rows[0];
    next();
})