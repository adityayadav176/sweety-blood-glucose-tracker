import { Router } from "express";
import { fetchUser, loginUser, logoutUser, refreshAccessToken, signupUser } from "../controllers/auth.controller.js";
import { getUser } from "../middlewares/getUser.middleware.js";

const router = Router();
router.post("/login", loginUser);
router.post("/signup", signupUser);
router.post("/logout", getUser, logoutUser);
router.post("/refreshToken", refreshAccessToken);
router.get("/", getUser, fetchUser);

export default router;
