import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import { CORS_ORIGIN } from "./envVariables.js";
import helmet from "helmet"
import { pool } from "./config/db.js";
import { errorHandler } from "./middlewares/ErrorHandler.js";
import AuthRouter from "./routes/user.routes.js"
import GlocoseRouter from "./routes/glucose.routes.js"
import HealthRoutes from "./routes/health.routes.js"
import ReportRoutes from "./routes/report.routes.js"

const app = express();
app.use(cookieParser());
app.use(helmet());
app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true,
}))
app.use(express.json());

app.use("/api/v1/auth" ,AuthRouter);
app.use("/api/v1/glucose" , GlocoseRouter);
app.use("/api/v1/health", HealthRoutes);
app.use("/api/v1/report", ReportRoutes);

app.use(errorHandler);

export {app};