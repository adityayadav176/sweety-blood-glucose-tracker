import { Router } from "express";
import { createReadings, deleteReadings, getReadings, updateReadings } from "../controllers/glucose.controller.js";

const router = Router();

router.post("/", createReadings);
router.patch("/:id",updateReadings);
router.delete("/:id",deleteReadings);
router.get("/", getReadings);

export default router;