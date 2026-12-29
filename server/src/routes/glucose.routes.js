import { Router } from "express";
import { createReadings, deleteReadings, getReadings, updateReadings } from "../controllers/glucose.controller.js";
import { getUser } from "../middlewares/getUser.middleware.js";

const router = Router();

router.post("/", getUser, createReadings);
router.patch("/:id", getUser, updateReadings);
router.delete("/:id", getUser, deleteReadings);
router.get("/", getUser, getReadings);

export default router;