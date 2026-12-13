import express from "express";
import { userMiddleware } from "../middlewares/user.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

import { addEvent, listEvents, searchEvent, updateEvent, deleteEvent } from "../controllers/event.controller.js";

const router = express.Router();

// Protected routes (authentication required)
router.post("", userMiddleware, adminMiddleware, addEvent);
router.get("", userMiddleware, listEvents);
router.get("/search", userMiddleware, searchEvent);
router.put("/:eventId", userMiddleware, adminMiddleware, updateEvent);
router.delete("/:eventId", userMiddleware, adminMiddleware, deleteEvent);

export default router;