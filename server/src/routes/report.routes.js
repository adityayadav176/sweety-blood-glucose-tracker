import { Router } from "express";
import { getDailyReport, getMonthlyReport, getReportBy1stToSelectedDate } from "../controllers/report.controller.js";

const router = Router();

router.get("/daily", getDailyReport);
router.get("/monthly",getMonthlyReport);
router.get("/selectedDate", getReportBy1stToSelectedDate);

export default router;
