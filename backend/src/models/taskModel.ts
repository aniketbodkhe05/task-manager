import prisma from "../config/prisma";
import { CreateTaskPayload, Task, UpdateTaskPayload } from "../types";

type SortOrder = "asc" | "desc";

export const getTaskById = async (
  id: number,
  userId: number
): Promise<Task | null> => {
  return await prisma.task.findFirst({
    where: { id, userId }
  });
};

export const createTask = async (
  taskData: CreateTaskPayload,
  userId: number
): Promise<Task> => {
  return await prisma.task.create({
    data: {
      ...taskData,
      done: false,
      userId
    }
  });
};

export const updateTask = async (
  id: number,
  userId: number,
  updatedTask: UpdateTaskPayload
): Promise<Task | null> => {
  try {
    return await prisma.task.update({
      where: { id, userId },
      data: {
        ...updatedTask
      }
    });
  } catch {
    return null;
  }
};

export const deleteTask = async (
  id: number,
  userId: number
): Promise<boolean> => {
  try {
    await prisma.task.delete({
      where: { id, userId }
    });
    return true;
  } catch {
    return false;
  }
};

export const toggleTaskDone = async (
  id: number,
  userId: number
): Promise<Task | null> => {
  try {
    const task = await prisma.task.findFirst({
      where: { id, userId }
    });

    if (!task) return null;

    return await prisma.task.update({
      where: { id, userId },
      data: { done: !task.done }
    });
  } catch (error) {
    console.error("Failed to update task:", error);
    return null;
  }
};

export const getTaskStats = async (userId: number) => {
  const total = await prisma.task.count({
    where: { userId }
  });

  const done = await prisma.task.count({
    where: { userId, done: true }
  });

  const active = total - done;

  return {
    total,
    active,
    done
  };
};

export const getAllTasks = async (
  userId: number,
  options?: {
    search?: string;
    priority?: "low" | "medium" | "high";
    done?: boolean;
    sortBy?: keyof Task;
    order?: SortOrder;
    page?: number;
    limit?: number;
  }
) => {
  const page = options?.page && options.page > 0 ? options.page : 1;
  const limit = options?.limit && options.limit > 0 ? options.limit : 10;
  const skip = (page - 1) * limit;

  const where: any = { userId };

  if (options?.search) {
    where.name = {
      contains: options.search,
      mode: "insensitive"
    };
  }

  if (options?.priority) {
    where.priority = options.priority;
  }

  if (typeof options?.done === "boolean") {
    where.done = options.done;
  }

  let orderBy: any = { createdAt: "desc" };
  if (options?.sortBy) {
    orderBy = {
      [options.sortBy]: options.order === "desc" ? "desc" : "asc"
    };
  }

  const [data, total] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy,
      skip,
      take: limit
    }),
    prisma.task.count({ where })
  ]);

  return {
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getAllTasksByUserId = async (userId: number): Promise<Task[]> => {
  return await prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });
};
