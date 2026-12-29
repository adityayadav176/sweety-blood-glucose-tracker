import { Router } from "express";
import { getDailyReport, getMonthlyReport, getMonthToDateReport } from "../controllers/report.controller.js";
import { getUser } from "../middlewares/getUser.middleware.js";

const router = Router();

router.get("/daily", getUser, getDailyReport);
router.get("/month-to-date", getUser, getMonthToDateReport);
router.get("/monthly", getUser, getMonthlyReport);


export default router;
