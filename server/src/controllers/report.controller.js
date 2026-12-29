import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";


const getDailyReport = AsyncHandler(async (req, res) => {
    const userId = req.user?.id;
    const { date } = req.query;

    if (!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    if (!date) {
        throw new ApiError(400, "Date is Required");
    }

    const parsedDate = new Date(date);

    if ( typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
         throw new ApiError(400, "Invalid Date")
    }

    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total_readings
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date = $2`,
        [userId, date]
    );

    const report = result.rows[0];

    if (Number(report.total_readings) === 0) {
        return res.status(200).json(
            new ApiResponse(200, "No readings found for this date", {
                highest: null,
                lowest: null,
                average: null,
                total_readings: 0,
                readings: [],
                empty: true
            })
        );
    }

    const readings = await pool.query(
        `SELECT
            glucose_value AS reading,
            reading_slot AS slot
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date = $2
         ORDER BY CASE reading_slot
            WHEN 'morning' THEN 1
            WHEN 'after-breakfast' THEN 2
            WHEN 'after-lunch' THEN 3
            WHEN 'after-dinner' THEN 4
         END`,
        [userId, date]
    );

    return res.status(200).json(
        new ApiResponse(200, "Daily Report Found Successfully", {
            ...report,
            readings: readings.rows,
            empty: false
        })
    );
});

const getMonthToDateReport = AsyncHandler(async (req, res) => {
    const userId = req.user?.id;
    const { date } = req.query;

    if (!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    if (!date) {
        throw new ApiError(400, "Date is Required");
    }

    const parsedDate = new Date(date);

    if ( typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
        throw new ApiError(400, "Invalid Date");
    }

    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total_readings
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= DATE_TRUNC('month', $2::date)::date
         AND reading_date <= $2::date`,
        [userId, date]
    );

    const report = result.rows[0];

    if (Number(report.total_readings) === 0) {
        return res.status(200).json(
            new ApiResponse(200, "No glucose readings available", {
                highest: null,
                lowest: null,
                average: null,
                total_readings: 0,
                readings: [],
                empty: true
            })
        );
    }

    const readings = await pool.query(
        `SELECT
            glucose_value AS reading,
            reading_slot AS slot,
            reading_date AS date
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= DATE_TRUNC('month', $2::date)::date
         AND reading_date <= $2::date
         ORDER BY
            reading_date ASC,
            CASE reading_slot
                WHEN 'morning' THEN 1
                WHEN 'after-breakfast' THEN 2
                WHEN 'after-lunch' THEN 3
                WHEN 'after-dinner' THEN 4
            END`,
        [userId, date]
    );

    return res.status(200).json(
        new ApiResponse(200, "Month-to-date report fetched successfully", {
            ...report,
            readings: readings.rows,
            empty: false
        })
    );
});

const getMonthlyReport = AsyncHandler(async (req, res) => {
    const userId = req.user?.id;

    if (!userId) {
        throw new ApiError(401, "Unauthorized Access Denied");
    }

    const result = await pool.query(
        `SELECT
            MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value), 1) AS average,
            COUNT(*) AS total_readings
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= (
             DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '1 month'
         )::date
         AND reading_date < DATE_TRUNC('month', CURRENT_DATE)::date`,
        [userId]
    );

    const report = result.rows[0];

    if (Number(report.total_readings) === 0) {
        return res.status(200).json(
            new ApiResponse(200, "No readings found for the previous month", {
                highest: null,
                lowest: null,
                average: null,
                total_readings: 0,
                readings: [],
                empty: true
            })
        );
    }

    const readings = await pool.query(
        `SELECT
            glucose_value AS reading,
            reading_slot AS slot,
            reading_date AS date
         FROM glucose_readings
         WHERE user_id = $1
         AND reading_date >= (
             DATE_TRUNC('month', CURRENT_DATE) - INTERVAL '1 month'
         )::date
         AND reading_date < DATE_TRUNC('month', CURRENT_DATE)::date
         ORDER BY
            reading_date ASC,
            CASE reading_slot
                WHEN 'morning' THEN 1
                WHEN 'after-breakfast' THEN 2
                WHEN 'after-lunch' THEN 3
                WHEN 'after-dinner' THEN 4
            END`,
        [userId]
    );

    return res.status(200).json(
        new ApiResponse(200, "Monthly report fetched successfully", {
            ...report,
            readings: readings.rows,
            empty: false
        })
    );
});


export {
    getDailyReport,
    getMonthlyReport,
    getMonthToDateReport
}