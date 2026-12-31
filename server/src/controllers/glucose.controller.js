import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const isUUID = (value) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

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

    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(reading_date) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) != reading_date) {
        throw new ApiError(400, "Invalid reading Date");
    }

    const dateCheck = await pool.query(
        `SELECT $1::date AS parsed_date, $1::date > CURRENT_DATE AS is_future`,
        [reading_date]
    )

    if(!dateCheck.rows[0].parsed_date || dateCheck.rows[0].is_future) {
        throw new ApiError(400, "Invalid or future reading date");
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
        throw error;
    }
}); 

const updateReadings = AsyncHandler(async(req, res) => {
    const {glucose_value, reading_date, reading_slot} = req.body;
    const {id} = req.params;
    const userId = req.user.id;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    if(!id || !isUUID(id)) {
        throw new ApiError(400, "Missing or Invalid Reading Id");
    }

    if(glucose_value === undefined && reading_date === undefined && reading_slot === undefined) {
        throw new ApiError(400, "Atleast One Field Are Required To be Changed");
    }

    const updateData = {};

    if(reading_date !== undefined) {
            const date = new Date(reading_date);

            if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(reading_date) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== reading_date) {
                throw new ApiError(400, "Invalid Reading Date");
            }
        
            const dateCheck = await pool.query(
                `SELECT $1::date > CURRENT_DATE AS is_future`,
                [reading_date]
            )

            if(dateCheck.rows[0].is_future) {
                throw new ApiError(400, "Date cannot be in the future");
            }
        updateData.reading_date = reading_date;
    }

    if(glucose_value !== undefined) {
        const value = Number(glucose_value);

        if(!Number.isInteger(value) || value < 40 || value > 600) {
            throw new ApiError(400, "Value Must be between 40 to 600");
        }
        updateData.glucose_value = value;
    }

    if(reading_slot !== undefined) {
        const allowedSlots = [
        'morning',
        'after-breakfast',
        'after-lunch',
        'after-dinner'
        ]

        if(!allowedSlots.includes(reading_slot)) {
            throw new ApiError(400, "Slots are only morning, after-breakfast, after-lunch, after-dinnner");
        }
        updateData.reading_slot = reading_slot;
    }

    const fields = Object.keys(updateData);
    const values = Object.values(updateData);

    const setQuery = fields.map((field, index) => `${field} = $${index+1}`).join(", ");

    values.push(id, userId);

    try {
        const result = await pool.query(
            `UPDATE glucose_readings SET ${setQuery}, updated_at = CURRENT_TIMESTAMP WHERE id = $${values.length - 1} AND user_id = $${values.length} RETURNING *`,
            values 
        );

        if(result.rows.length === 0) {
            throw new ApiError(404, "Reading not found");
        }

        return res.status(200).json(
            new ApiResponse(200, "Reading updated successfully", result.rows[0])
        )
    } catch (error) {
        if(error.code === "23505") {
            throw new ApiError(409, "A reading already exists for this date and slot");
        }

        throw error;
    }
});

const deleteReadings = AsyncHandler(async(req, res) => {
    const {id} = req.params;
    const userId = req.user.id;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    if(!id || !isUUID(id)) {
        throw new ApiError(400, "Missing or Invalid Reading Id");
    }

    const result = await pool.query(
        `DELETE FROM glucose_readings WHERE id = $1 AND user_id = $2 RETURNING *`,
        [id, userId]
    )

    if(result.rows.length === 0) {
        throw new ApiError(404, "Reading Not Found");
    }

    return res.status(200).json(
        new ApiResponse(200, "Reading Deleted Successfully", result.rows[0])
    )
});

const getReadings = AsyncHandler(async(req, res) => {
    const userId = req.user.id;

    if(!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    const result = await pool.query(
       `SELECT * FROM glucose_readings
        WHERE user_id = $1
        ORDER BY reading_date DESC,
        created_at DESC`,
        [userId]
    )

    if(result.rows.length === 0) {
        return res.status(200).json(
            new ApiResponse(200, "No Readings Found", [])
        )
    }

    return res.status(200).json(
        new ApiResponse(200, "Readings Fetched Successfully", result.rows)
    )
});

export {
    createReadings,
    updateReadings,
    deleteReadings,
    getReadings
}