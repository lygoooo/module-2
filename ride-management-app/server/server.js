import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import ridesRouter from "./src/routes/rides.js";
import contractsRouter from "./src/routes/contracts.js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_, res) => res.json({ ok: true, service: "ride-management" }));

app.use("/api/rides", ridesRouter);
app.use("/api/contracts", contractsRouter);

const PORT = process.env.PORT || 4001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ride_management";

mongoose.connect(MONGO_URI).then(() => {
  console.log("Mongo connected");
  app.listen(PORT, () => console.log(`Ride Management API on :${PORT}`));
}).catch(err => {
  console.error("Mongo error", err);
  process.exit(1);
});
