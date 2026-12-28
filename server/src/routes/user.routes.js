import { Router } from "express";
import { fetchUser, loginUser, logoutUser, refreshAccessToken, signupUser } from "../controllers/auth.controller.js";

const router = Router();
router.post("/login", loginUser);
router.post("/signup", signupUser);
router.post("/logout", logoutUser);
router.post("/refreshToken", refreshAccessToken);
router.get("/", fetchUser);

export default router;
