import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  passengers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  origin: { label: String, lat: Number, lng: Number },
  destination: { label: String, lat: Number, lng: Number },
  date: Date,
  seats: { type: Number, default: 3 },
  status: { type: String, enum: ["upcoming", "completed", "cancelled"], default: "upcoming" }
}, { timestamps: true });

export default mongoose.model("Ride", rideSchema);
