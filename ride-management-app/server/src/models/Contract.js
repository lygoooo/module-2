import mongoose from "mongoose";

const contractSchema = new mongoose.Schema({
  name: String,
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  startDate: Date,
  endDate: Date,
  weekdays: [Number], // 0..6
  defaultDepartureTime: String, // "08:30"
  route: {
    origin: { label: String, lat: Number, lng: Number },
    destination: { label: String, lat: Number, lng: Number }
  },
  autoPostExtraSeats: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Contract", contractSchema);
