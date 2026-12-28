import { Router } from "express";
import { dbHealth, systemHelth } from "../controllers/health.controllers.js";

const router = Router();

router.get("/", systemHelth);
router.get("/dbHelth", dbHealth);

export default router;