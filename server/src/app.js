import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import { CORS_ORIGIN } from "./envVariables.js";
import helmet from "helmet"
import { pool } from "./config/db.js";
import { errorHandler } from "./middlewares/ErrorHandler.js";

const app = express();
app.use(cookieParser());
app.use(helmet());
app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
}))
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sweety API Working!"
    })
})

app.get("/api/health/db", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT current_database(), current_user"
        );

        res.status(200).json({
            success: true,
            message: "Database connected successfully",
            database: result.rows[0].current_database,
            user: result.rows[0].current_user
        });

    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

app.use(errorHandler);

export {app};