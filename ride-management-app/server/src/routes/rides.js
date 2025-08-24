import express from "express";
import Ride from "../models/Ride.js";

const router = express.Router();

// Create a ride (driver posting a ride)
router.post("/", async (req, res) => {
  try {
    const ride = await Ride.create(req.body);
    res.status(201).json(ride);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Get a user's ride history (posted or joined)
router.get("/history/:userId", async (req, res) => {
  const { userId } = req.params;
  const rides = await Ride.find({
    $or: [{ driver: userId }, { passengers: userId }]
  }).sort({ date: -1 });
  res.json(rides);
});

// Get a single past ride detail
router.get("/:rideId", async (req, res) => {
  const ride = await Ride.findById(req.params.rideId).populate("driver passengers");
  if (!ride) return res.status(404).json({ error: "Ride not found" });
  res.json(ride);
});

// Simple recommendation based on 'destination.label' similar to provided query string
router.get("/recommend/:userId", async (req, res) => {
  const { userId } = req.params;
  const q = (req.query.q || "").toLowerCase();
  const rides = await Ride.find({ status: "upcoming" }).limit(20);
  const recommendations = rides.filter(r => (r.destination?.label || "").toLowerCase().includes(q));
  res.json({ userId, query: q, results: recommendations });
});

export default router;
