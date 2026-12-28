const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
const PORT = process.env.PORT || 8000;
const DB_USER = process.env.DB_USER;
const DB_HOST = process.env.DB_HOST;
const DB_NAME = process.env.DB_NAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_PORT = Number(process.env.DB_PORT) || 5432;
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET
const REFRESH_TOKEN_SECRET =process.env.REFRESH_TOKEN_SECRET 
const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY
const REFRESH_TOKEN_EXPIRY =process.env.REFRESH_TOKEN_EXPIRY 
const NODE_ENV = process.env.NODE_ENV;

export {
    ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_EXPIRY,
    ACCESS_TOKEN_EXPIRY,
    REFRESH_TOKEN_SECRET,
    CORS_ORIGIN,
    PORT,
    DB_NAME,
    DB_HOST,
    DB_PASSWORD,
    DB_PORT,
    DB_USER,
    NODE_ENV
}