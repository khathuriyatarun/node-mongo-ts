import express, { Application } from "express";
import { logger } from "./utils/logger.ts";
import { env } from "./config/env.ts";
import router from "./routes/index.ts";

const app: Application = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Register routes
app.use("/api", router);


app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", environment: env.NODE_ENV });
});

// Error handler placeholder for now
app.use((err: any, _req: any, res: any, _next: any) => {
  logger.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

export default app;
