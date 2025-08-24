import express from "express";
import Contract from "../models/Contract.js";
import Ride from "../models/Ride.js";

const router = express.Router();

// Create a weekly contract
router.post("/", async (req, res) => {
  try {
    const contract = await Contract.create(req.body);
    res.status(201).json(contract);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// List a user's contracts
router.get("/user/:userId", async (req, res) => {
  const { userId } = req.params;
  const contracts = await Contract.find({ users: userId });
  res.json(contracts);
});

// Auto post upcoming week's rides if extra seats are available
router.post("/:contractId/auto-post", async (req, res) => {
  const { contractId } = req.params;
  const { seats = 1, startDate, days = 7 } = req.body;
  const contract = await Contract.findById(contractId);
  if (!contract) return res.status(404).json({ error: "Contract not found" });

  const start = startDate ? new Date(startDate) : new Date();
  const created = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const weekday = d.getDay();
    if (contract.weekdays.includes(weekday)) {
      const ride = await Ride.create({
        driver: contract.users[0],
        passengers: [],
        origin: contract.route.origin,
        destination: contract.route.destination,
        date: d,
        seats
      });
      created.append = created.push(ride);
    }
  }
  res.json({ created });
});

export default router;
