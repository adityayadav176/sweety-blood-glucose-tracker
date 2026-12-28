import { pool } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const getDailyReport = AsyncHandler(async(req, res) => {
    
});

const getMonthlyReport = AsyncHandler(async(req, res) => {

});

const getReportBy1stToSelectedDate = AsyncHandler(async(req, res) => {
    
});

export {
    getDailyReport,
    getReportBy1stToSelectedDate,
    getMonthlyReport
}