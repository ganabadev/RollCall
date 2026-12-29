import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { globalLimiter } from "./middleware/rate-limit.ts";

const app = express();

import authRoutes from "../src/module/auth/auth.route.ts";

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", globalLimiter);

const v1 = express.Router();

v1.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

v1.use("/auth", authRoutes);
// v1.use("/branches", branchRoutes);
// v1.use("/staff", staffRoutes);

app.use("/api/v1", v1);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
