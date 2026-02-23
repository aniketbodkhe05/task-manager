import cors from "cors";
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import tasksRouter from "./routes/tasks";
import { errorHandler } from "./middlewares/errorhandler";
import { httpLogger } from "./middlewares/httpLogger";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import { logger } from "./utils/logger";
import prisma from "./config/prisma";
import { fetchEnvVar } from "./utils";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;

for (const envVar of [
  "FRONTEND_APP_URL",
  "NODE_ENV",
  "DATABASE_URL",
  "JWT_SECRET"
]) {
  fetchEnvVar(envVar);
}

app.use(
  cors({
    origin: process.env.FRONTEND_APP_URL,
    credentials: true
  })
);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

app.use(express.json());

app.use(cookieParser());
app.use(httpLogger);

// Health check
app.get("/api/health", async (req: Request, res: Response) => {
  try {
    await prisma.$executeRaw`select 1`;

    res.json({
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      database: "disconnected",
      timestamp: new Date().toISOString()
    });
  }
});

app.use("/api/auth", authRouter);

app.use("/api/tasks", tasksRouter);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

export default app;
