import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import { CORS_ORIGIN } from "./envVaribles.js";
import helmet from "helmet"

const app = express();
app.use(cookieParser());
app.use(helmet());
app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
}))
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sweety API Working!"
    })
})

export {app};