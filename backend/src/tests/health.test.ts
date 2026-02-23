import request from "supertest";
import app from "../server";

describe("Health API", () => {
  it("should return ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
