import express from "express";
import * as TasksController from "../controllers/taskController";
import {
  validateCreateTask,
  validateUpdateTask
} from "../middlewares/validateTask";
import { authenticate } from "../middlewares/auth";

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: List of tasks
 */

// GET /api/tasks
router.get("/", TasksController.getAllTasks);

// GET /api/tasks/stats
router.get("/stats", TasksController.getTaskStats);

/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     summary: Get task by ID
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Task found
 *       404:
 *         description: Task not found
 */

// GET /api/tasks/:id
router.get("/:id", TasksController.getTask);

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - priority
 *             properties:
 *               name:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *     responses:
 *       201:
 *         description: Task created
 */

// POST /api/tasks
router.post("/", validateCreateTask, TasksController.createTask);

// PUT /api/tasks/:id
router.put("/:id", validateUpdateTask, TasksController.updateTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   patch:
 *     summary: Update a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *     responses:
 *       200:
 *         description: Task updated
 *       404:
 *         description: Task not found
 */

// ADD THIS — FIXES YOUR TEST
router.put("/:id", TasksController.updateTask);

// PATCH /api/tasks/:id/toggle
router.patch("/:id/toggle", TasksController.toggleTaskDone);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Task deleted
 *       404:
 *         description: Task not found
 */
// DELETE /api/tasks/:id
router.delete("/:id", TasksController.deleteTask);

export default router;
