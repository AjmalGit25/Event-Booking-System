import * as z from "zod";

// Validate incoming data with zod
export const bookingSchema = z.object({
  tickets: z.number().int().min(1, "Minimum 1 ticket is allowed").max(5, "Maximum 5 tickets are allowed")
});

// For partial event updates
export const updateEventBookingSchema = bookingSchema.partial();