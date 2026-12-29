import { Pool } from "pg"
import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER } from "../envVariables.js"

export const pool = new Pool({
    user: DB_USER,
    host: DB_HOST,
    database: DB_NAME,
    password: DB_PASSWORD,
    port: DB_PORT,
})

pool.on("connect", () => {
    console.log("PostgresSQL connected successfully");
})

pool.on("error", (err) => {
    console.log("Unexpected PostgresSQL error:", err);
})

console.log({user: DB_USER,
    host: DB_HOST,
    database: DB_NAME,
    password: DB_PASSWORD,
    port: DB_PORT})