import request from "supertest";
import app from "../server";

describe("Tasks API", () => {
  let taskId: number;

  it("creates a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ name: "Test Task", priority: "low" })
      .expect(201)
      .then(async (res) => {
        expect(res.body.name).toBe("Test Task");
        expect(res.body.priority).toBe("low");
      });
  });
});
