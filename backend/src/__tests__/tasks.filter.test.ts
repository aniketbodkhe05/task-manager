import request from "supertest";
import app from "../server";
export interface Task {
  id?: string;
  name: string;
  priority: "low" | "medium" | "high";
  done: boolean;
}

describe("Tasks API - Filtering", () => {
  beforeAll(async () => {
    // Create a completed task
    await request(app).post("/api/tasks").send({
      name: "Completed task",
      priority: "low",
      done: true
    });

    // Create an incomplete task
    await request(app).post("/api/tasks").send({
      name: "Pending task",
      priority: "medium",
      done: false
    });
  });
  it("returns only completed tasks when done=true", async () => {
    const res = await request(app).get("/api/tasks?done=true");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("data");

    const tasks = res.body.data as Task[];

    tasks.forEach((task) => {
      expect(task.done).toBe(true);
    });
  });

  it("returns only pending tasks when done=false", async () => {
    const res = await request(app).get("/api/tasks?done=false");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("data");

    const tasks: Task[] = res.body.data;

    tasks.forEach((task) => {
      expect(task.done).toBe(false);
    });
  });
});
