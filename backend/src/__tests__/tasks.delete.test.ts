import request from "supertest";
import app from "../server";

describe("Tasks API - Delete", () => {
  let taskId: number;

  beforeAll(async () => {
    const res = await request(app).post("/api/tasks").send({
      name: "Task to delete",
      priority: "low"
    });

    taskId = res.body.id;
  });

  it("deletes a task by id", async () => {
    const res = await request(app).delete(`/api/tasks/${taskId}`);

    expect(res.status).toBe(204);
    expect(res.body).toEqual({}); // important
  });

  it("returns 404 when deleting non-existing task", async () => {
    const res = await request(app).delete("/api/tasks/999999999");

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("message", "Task not found");
  });
});
