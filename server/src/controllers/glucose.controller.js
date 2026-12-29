import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { validate as isUUID } from "uuid";

const createReadings = AsyncHandler(async(req, res) => {
    const {glucose_value, reading_date, reading_slot} = req.body;

    if(glucose_value === undefined || reading_date === undefined || reading_slot === undefined) {
        throw new ApiError(400, "All Fields Are Required");
    }

    const userId = req.user?.id;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    const value = Number(glucose_value);

    if(!Number.isInteger(value) || value < 40 || value > 600) {
        throw new ApiError(400, "Glucose value must be between 40 and 600");
    }

    const allowedSlots = [
        'morning',
        'after-breakfast',
        'after-lunch',
        'after-dinner'   
    ]

    if(!allowedSlots.includes(reading_slot)) {
        throw new ApiError(400, "Slots are only morning, after-breakfast, after-lunch, after-dinner");
    }

    const date = new Date(reading_date);

    if(!/^\d{4}-\d{2}-\d{2}$/.test(reading_date) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) != reading_date) {
        throw new ApiError(400, "Invalid reading Date");
    }

    if(reading_date > new Date().toISOString().slice(0, 10)) {
        throw new ApiError(400, "Future dates are not allowed");
    }

    try {
        const result = await pool.query(
            `INSERT INTO glucose_readings(user_id, glucose_value, reading_date, reading_slot) VALUES ($1, $2, $3, $4) RETURNING *`,
            [userId, value, reading_date, reading_slot],
        );

        return res.status(201).json(
        new ApiResponse(201, "Glucose reading added successfully", result.rows[0])
    )
    } catch (error) {
        if(error.code === "23505") {
            throw new ApiError(409, "A reading already exists for this date time slot.");
        }
    }
}); 



export {
    createReadings
}