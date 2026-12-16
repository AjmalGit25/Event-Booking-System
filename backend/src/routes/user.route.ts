import express from "express";
import { userMiddleware } from "../middlewares/user.middleware.js";
import { register, login, logout, getMe } from "../controllers/user.controller.js";

const router = express.Router();

// Public routes (no authentication required)
router.post("/register", register);
router.post("/login", login);
router.get("/me", userMiddleware, getMe);

// Protected route (authentication required)
router.post("/logout", userMiddleware, logout);

export default router;