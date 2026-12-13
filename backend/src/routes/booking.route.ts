import express from "express";
import { userMiddleware } from "../middlewares/user.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";

import { bookEvent, addSeats, bookedEvents, cancelEvent } from "../controllers/booking.controller.js";

const router = express.Router();

// Protected routes (authentication required)
router.post("/:eventId/book", userMiddleware, bookEvent);
router.post("/:eventId/add-seats", userMiddleware, adminMiddleware, addSeats);
router.get("/me", userMiddleware, bookedEvents);
router.post("/:eventId/cancel", userMiddleware, cancelEvent);

export default router;