import { ApiError } from "../utils/ApiError.js";

export const errorHandler = (err, req, res, next) => {
    let error = err;

    if(!(error instanceof ApiError)) {
        error = new ApiError(err.statusCode || 500, err.message || "Internal Server Error");
    }

    const {statusCode, message, errors} = error;
    
    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
        errors,
    })
}
