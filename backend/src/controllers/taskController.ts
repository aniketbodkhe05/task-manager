import { NextFunction, Response } from "express";
import * as TaskModel from "../models/taskModel";
import {
  CreateTaskPayload,
  UpdateTaskPayload,
  Task,
  AuthRequest
} from "../types";

const ensureIsAuthenticated = (req: AuthRequest, res: Response) => {
  if (!req.userId) {
    res.status(401).json({ message: "Not authenticated" });
    return false;
  }
  return true;
};

export const getTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }
    const userId = req.userId as number;
    const task = await TaskModel.getTaskById(id, req.userId!);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const newTask = await TaskModel.createTask(
      req.body as CreateTaskPayload,
      req.userId!
    );

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const id = Number(req.params.id);
    const updatedTask = await TaskModel.updateTask(
      id,
      req.userId!,
      req.body as UpdateTaskPayload
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const id = Number(req.params.id);
    const deleted = await TaskModel.deleteTask(id, req.userId!);

    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const toggleTaskDone = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const id = Number(req.params.id);
    const task = await TaskModel.toggleTaskDone(id, req.userId!);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const getTaskStats = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const stats = await TaskModel.getTaskStats(req.userId!);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

export const getAllTasks = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!ensureIsAuthenticated(req, res)) return;

    const { q, priority, done, sortBy, order, page, limit } = req.query;

    const result = await TaskModel.getAllTasks(req.userId!, {
      search: typeof q === "string" ? q : undefined,
      priority:
        priority === "low" || priority === "medium" || priority === "high"
          ? priority
          : undefined,
      done: done === "true" ? true : done === "false" ? false : undefined,
      sortBy: sortBy as keyof Task | undefined,
      order: order === "desc" ? "desc" : "asc",
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
};
