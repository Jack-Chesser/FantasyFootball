const request = require("supertest");
const app = require("../server");

describe("Fantasy Football API", () => {
  test("GET / should return API information", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Fantasy Football API");
  });

  test("GET /teams should return status 200", async () => {
    const response = await request(app).get("/teams");

    expect(response.statusCode).toBe(200);
  });

  test("GET /players should return status 200", async () => {
    const response = await request(app).get("/players");

    expect(response.statusCode).toBe(200);
  });

  test("GET /bets should return status 200", async () => {
    const response = await request(app).get("/bets");

    expect(response.statusCode).toBe(200);
  });
});