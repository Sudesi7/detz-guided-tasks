import request from "supertest";
import app from "../server.js";

describe("GET /api/health", () => {
  it("should return status 200 and { status: 'healthy' }", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "healthy" });
  });
});
