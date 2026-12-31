import "dotenv/config"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { pool } from "../src/config/db.js"

const schemaPath = new URL("../../database/schema.sql", import.meta.url)
const schema = await readFile(fileURLToPath(schemaPath), "utf8")

try {
    await pool.query(schema)
    console.log("Database schema applied successfully")
} catch (error) {
    console.error("Database migration failed:", error.message)
    process.exitCode = 1
} finally {
    await pool.end()
}
