import { Request, Response } from "express";
import Event from "../models/event.model.js";
import { eventSchema, updateEventSchema } from "../validations/eventValidation.js";

// =========================== Add Event ===========================
export const addEvent = async (req: Request, res: Response) => {
  // Validate incoming data with zod
  const result = eventSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({ message: "Invalid event data", errors: result.error.issues });
  }

  const { code, name, venue, category, date, price, totalSeats } = result.data;

  try {

    const event = await Event.create({
      code,
      name,
      venue,
      category,
      date,
      price,
      totalSeats,
      seats: totalSeats
    });

    return res.status(200).json({ message: "Event successfully created!", event });

  } catch (error) {
    console.log("Error during add event: ", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return res.status(409).json({ message: "Duplicate event code found! Event code already exists!" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
}


// =========================== List Events ===========================
export const listEvents = async (req: Request, res: Response) => {
  try {
    const events = await Event.find();
    return res.status(200).json({ message: "Event lists successfully fetched!", events });

  } catch (error) {
    console.log("Error during fetching events: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


// =========================== Search Event ===========================
export const searchEvent = async (req: Request, res: Response) => {
  const {
    name,
    code,
    category,
    venue,
    priceMin,
    priceMax,
    dateFrom,
    dateTo
  } = req.query;

  // Build a dynamic MongoDB filter ========================== [ref: AI help]
  const filter: Record<string, unknown> = {};

  if (name) {
    filter.name = { $regex: String(name), $options: "i" };
  }

  if (code) {
    filter.code = code;
  }

  if (category) {
    filter.category = category;
  }

  if (venue) {
    filter.venue = { $regex: String(venue), $options: "i" };
  }

  if (priceMin !== undefined || priceMax !== undefined) {
    const priceFilter: { $gte?: number; $lte?: number } = {};

    if (priceMin !== undefined) {
      priceFilter.$gte = Number(priceMin);
    }

    if (priceMax !== undefined) {
      priceFilter.$lte = Number(priceMax);
    }

    filter.price = priceFilter;
  }

  if (dateFrom || dateTo) {
    const dateFilter: { $gte?: Date; $lte?: Date } = {};

    if (dateFrom) dateFilter.$gte = new Date(String(dateFrom));
    if (dateTo) dateFilter.$lte = new Date(String(dateTo));

    filter.date = dateFilter;
  }

  try {
    const events = await Event.find(filter);

    if (!events) {
      return res.status(404).json({ message: "Event not found!" });
    }

    return res.status(200).json({ message: "Event fetched successfully!", events });

  } catch (error) {
    console.log("Error during fetching the event: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


// =========================== Update Event (Admin only) ===========================
export const updateEvent = async (req: Request, res: Response) => {
  const { eventId } = req.params;

  try {
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found!" });
    }

    const result = updateEventSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: "Invalid event data", errors: result.error.issues });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      eventId,
      { $set: result.data },
      { new: true, runValidators: true }
    );

    return res.status(200).json({ message: "Event updated successfully!", updatedEvent });

  } catch (error) {
    console.log("Error during updating the event: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}



// =========================== Delete Event (Admin only) ===========================
export const deleteEvent = async (req: Request, res: Response) => {
  const { eventId } = req.params;

  try {
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found!" });
    }

    await Event.findByIdAndDelete(eventId);     // delete

    return res.status(200).json({ message: "Event deleted successfully!" });

  } catch (error) {
    console.log("Error during deleting the event: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}