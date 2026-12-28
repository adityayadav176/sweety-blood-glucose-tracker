import { pool } from "./db.js";

const testConnection = async() => {
    try {
        const result = await pool.query(
            "SELECT NOW(), current_database()"
        )
        console.log("Database Connected Successfully", result.rows[0]);
    } catch (error) {
        console.log("Database Connection Failed", error);
    } finally {
        pool.end();
    }
}

testConnection();