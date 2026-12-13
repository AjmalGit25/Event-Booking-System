import { Schema, model } from "mongoose";
import { required } from "zod/mini";

const eventSchema = new Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  venue: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ["concert", "conference", "sports", "theatre", "summit", "exhibition"]
  },
  date: {
    type: Date,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  totalSeats: {
    type: Number,
    required: true,
    min: 1
  },
  seats: {
    type: Number,
    required: true,
    min: 0
  }
});

const Event = model("Event", eventSchema);

export default Event;