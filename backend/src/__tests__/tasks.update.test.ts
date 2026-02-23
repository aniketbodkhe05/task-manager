import request from "supertest";
import app from "../server";

describe("Tasks API - Update", () => {
  it("updates a task by id", async () => {
    // Create a task
    const createRes = await request(app).post("/api/tasks").send({
      name: "Original task",
      priority: "medium"
    });

    // USE THE RETURNED ID — THIS IS THE KEY
    const taskId = createRes.body.id;

    // Update the SAME task
    const updateRes = await request(app).patch(`/api/tasks/${taskId}`).send({
      name: "Updated task",
      priority: "high"
    });

    //  Assertions
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.id).toBe(taskId);
    expect(updateRes.body.name).toBe("Updated task");
    expect(updateRes.body.priority).toBe("high");
  });

  it("returns 404 for non-existing task", async () => {
    const res = await request(app)
      .patch("/api/tasks/999999")
      .send({ name: "No task" });

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Task not found" });
  });
});
