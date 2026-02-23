export type Priority = "low" | "medium" | "high";

export type TaskFilter = "active" | "done" | "all";

export type Task = {
  id: number;
  name: string;
  priority: Priority;
  done: boolean;
  createdAt?: string;
  updatedAt?: string;
  userId: number;
};

export type NewTaskInput = {
  name: string;
  priority: Priority;
};

export type LoginData = {
  email: string;
  password: string;
};
export type RegistrationData = {
  email: string;
  password: string;
  name: string;
};

export type User = {
  id: number;
  email: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
};
