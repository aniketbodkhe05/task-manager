import { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { z } from "zod";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (
  err,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  // Zod validation errors
  if (err instanceof z.ZodError) {
    logger.warn(
      {
        path: req.originalUrl,
        method: req.method,
        issues: err.issues
      },
      "Validation failed"
    );

    return res.status(400).json({
      message: "Validation failed",
      errors: err.issues
    });
  }

  // Known application errors
  if (err instanceof Error) {
    const statusCode = res.statusCode >= 400 ? res.statusCode : 500;

    logger.error(
      {
        path: req.originalUrl,
        method: req.method,
        message: err.message,
        stack: err.stack
      },
      "Unhandled error"
    );

    return res.status(statusCode).json({
      message: err.message || "Internal Server Error",
      stack: process.env.NODE_ENV === "production" ? "🥞" : err.stack
    });
  }

  // Unknown error
  logger.error(
    {
      path: req.originalUrl,
      method: req.method,
      err
    },
    "Unknown error"
  );

  return res.status(500).json({
    message: "Internal Server Error"
  });
};
