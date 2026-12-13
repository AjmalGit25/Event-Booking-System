import * as z from "zod";

// Validate incoming data with zod
export const eventSchema = z.object({
  code: z.string().trim().min(3, "Code must be at least 3 characters long").max(20, "Code must be at max 20 characters long"),
  name: z.string().trim().min(5, "Name must be at least 5 characters long").max(100, "Name must be at max 100 characters long"),
  venue: z.string().trim().min(3, "Venue name must be at least 3 characters long"),
  category: z.enum(["concert", "conference", "sports", "theatre", "summit", "exhibition"]),
  date: z.iso.datetime().refine((value) => new Date(value) > new Date(), "Event date must be in the future"),
  price: z.number().min(0, "Price cannot be less than 0"),
  totalSeats: z.number().int().min(0, "Seats number cannot be negative")
});

// For partial event updates
export const updateEventSchema = eventSchema.partial();