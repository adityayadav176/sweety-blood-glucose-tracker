import { pool } from '../config/db.js';
import { AsyncHandler } from './../utils/AsyncHandler.js';
import { ApiResponse } from './../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
const systemHelth = (req, res) => {
    return res.status(200).json(
        new ApiResponse(200, "Sweety Api is working")
    )
};

const dbHealth = AsyncHandler(async(req, res) => {
        const result = await pool.query(
            "SELECT current_database(), current_user;"
        )

        return res.status(200).json(
           new ApiResponse(200, "Database connected successfully", {
            database: result.rows[0].current_database,
            user: result.rows[0].current_user
        })
        )
    } 
);

export {
    systemHelth,
    dbHealth,
}