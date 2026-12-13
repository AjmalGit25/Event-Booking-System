import { Request, Response } from "express";
import Booking from "../models/booking.model.js";
import Event from "../models/event.model.js";
import { bookingSchema } from "../validations/bookingValidations.js";
import mongoose from "mongoose";


// =========================== Book Event ===========================
export const bookEvent = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const eventId = req.params.eventId;

  // Validate event ID
  if (typeof eventId !== "string" || !mongoose.isValidObjectId(eventId)) {
    return res.status(400).json({ message: "Invalid event ID!" });
  }

  // Validate incoming data with zod
  const result = bookingSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ message: "Invalid event data", errors: result.error.issues });
  }

  const { tickets } = result.data;


  // MongoDB Transaction (maintaining ACID properties) ---------------------------
  const session = await mongoose.startSession();
  let failure: { status: number; message: string } | null = null;
  let bookingId: string | null = null;

  try {
    await session.withTransaction(async () => {
      // Check whether the event exists
      const existingEvent = await Event.findById(eventId).session(session);

      if (!existingEvent) {
        failure = { status: 404, message: "Event not found!" };
        return;
      }

      // Atomically decrease available seats
      const event = await Event.findOneAndUpdate(
        {
          _id: eventId,
          seats: { $gte: tickets }
        },
        {
          $inc: { seats: -tickets }
        },
        {
          returnDocument: "after",
          session
        }
      );

      if (!event) {
        failure = { status: 409, message: "Not enough seats available!" };
        return;
      }

      // Calculate prices on the backend
      const pricePerTicket = event.price;
      const totalPrice = pricePerTicket * tickets;

      // Create booking record
      const [booking] = await Booking.create(
        [{
          userId,
          eventId,
          tickets,
          pricePerTicket,
          totalPrice,
          status: "confirmed"
        }],
        { session }
      );

      bookingId = booking._id.toString();
    });

    if (failure) {
      const { status, message } = failure as { status: number; message: string };
      return res.status(status).json({ message });
    }

    return res.status(200).json({ message: "Event successfully booked!", bookingId });
  } catch (error) {
    console.log("Error during booking event: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
  finally {
    await session.endSession();
  }
}


// =========================== Add Seats ===========================
export const addSeats = async (req: Request, res: Response) => {
  const eventId = req.params.eventId;

  const { additionalSeats } = req.body;

  // Validate event ID
  if (typeof eventId !== "string" || !mongoose.isValidObjectId(eventId)) {
    return res.status(400).json({ message: "Invalid event ID!" });
  }

  try {
    await Event.findByIdAndUpdate(
      eventId,
      {
        $inc: {
          totalSeats: additionalSeats,
          seats: additionalSeats
        }
      },
      { returnDocument: "after" }
    );

    return res.status(200).json({ message: "Event seats successfully increased!" });

  } catch (error) {
    console.log("Error during adding seats: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


// =========================== List Booked Events ===========================
export const bookedEvents = async (req: Request, res: Response) => {
  const userId = req.user?.userId;

  try {
    const bookings = await Booking.find({ userId }).populate("eventId");

    return res.status(200).json({ message: "Booked events successfully fetched!", bookings });
  } catch (error) {
    console.log("Error during fetching booked events: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// =========================== Cancel Event ===========================
export const cancelEvent = async (req: Request, res: Response) => {
  const userId = req.user?.userId;
  const eventId = req.params.eventId;

  // Validate event ID
  if (typeof eventId !== "string" || !mongoose.isValidObjectId(eventId)) {
    return res.status(400).json({ message: "Invalid event ID!" });
  }

  const session = await mongoose.startSession();

  try {
    const result = await session.withTransaction(async () => {

      // Find booking belonging to this user
      const booking = await Booking.findOne({ _id: eventId, userId }).session(session);

      if (!booking) {
        return { success: false as const, status: 404, message: "Booking not found!" };
      }

      if (booking.status === "cancelled") {
        return { success: false as const, status: 409, message: "Booking is already cancelled!" };
      }

      // Update booking status
      const cancelledBooking = await Booking.findOneAndUpdate(
        {
          _id: eventId,
          userId,
          status: "confirmed"
        },
        {
          $set: { status: "cancelled" }
        },
        {
          returnDocument: "before",
          session
        }
      );

      if (!cancelledBooking) {
        return { success: false as const, status: 409, message: "Booking could not be cancelled!" };
      }

      // Restore available seats
      const updatedEvent = await Event.findByIdAndUpdate(
        cancelledBooking.eventId,
        {
          $inc: { seats: cancelledBooking.tickets }
        },
        { session }
      );

      if (!updatedEvent) {
        throw new Error("Associated event not found!");
      }

      return {
        success: true as const,
        message: "Booking successfully cancelled!",
        bookingId: cancelledBooking._id.toString(),
        seatsRestored: cancelledBooking.tickets
      };
    });

    if (!result) {
      return res.status(500).json({ message: "Transaction failed!" });
    }

    if (!result.success) {
      return res.status(result.status).json({ message: result.message });
    }

    return res.status(200).json(result);

  } catch (error) {
    console.log("Error during cancelling event: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
  finally {
    await session.endSession();
  }
}