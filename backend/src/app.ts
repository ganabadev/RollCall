import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { globalLimiter } from "./middleware/rate-limit.ts";
import authRoutes from "./module/auth/auth.route.ts";

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = [
  process.env.CLIENT_URL,
  process.env.DASHBOARD_URL,
].filter((origin): origin is string => Boolean(origin));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    credentials: true,
    exposedHeaders: ["Retry-After", "RateLimit", "RateLimit-Policy"],
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", globalLimiter);

const v1 = express.Router();

v1.get("/health", (_req, res) => {
  return res.status(200).json({
    status: "ok",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

v1.use("/auth", authRoutes);

app.use("/api/v1", v1);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
