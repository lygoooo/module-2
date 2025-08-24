import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  homeLocation: {
    label: String,
    lat: Number,
    lng: Number
  }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
