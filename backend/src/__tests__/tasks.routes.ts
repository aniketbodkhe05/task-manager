import { Router } from "express";
import {
  createTask,
  getTask,
  updateTask,
  deleteTask
} from "../controllers/taskController";

const router = Router();

router.post("/", createTask);
router.get("/", getTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
