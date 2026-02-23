import request from "supertest";
import app from "../server";

describe("Tasks API", () => {
  let taskId: number;

  it("creates a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ name: "Learn Jest", priority: "medium" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    taskId = res.body.id;
  });

  it("gets all tasks with pagination", async () => {
    const res = await request(app).get("/api/tasks");

    expect(res.status).toBe(200);

    // Data
    expect(res.body).toHaveProperty("data");
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);

    // Pagination
    expect(res.body).toHaveProperty("pagination");
    expect(typeof res.body.pagination.page).toBe("number");
    expect(res.body.pagination).toHaveProperty("limit");
    expect(res.body.pagination).toHaveProperty("total");
    expect(res.body.pagination).toHaveProperty("totalPages");
  });
});
