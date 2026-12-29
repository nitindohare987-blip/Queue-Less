import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import { createApp } from "../src/app.js";
import type { HealthResponse } from "../src/routes/health.route.js";

describe("QueueLess API — Day 1 health check", () => {
  let server: http.Server;
  let baseUrl: string;

  before(async () => {
    const app = createApp();
    server = http.createServer(app);
    await new Promise<void>((resolve) => {
      server.listen(0, "127.0.0.1", () => resolve());
    });
    const address = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it("GET /api/health returns 200 with service metadata", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);

    const body = (await response.json()) as HealthResponse;
    assert.equal(body.status, "ok");
    assert.equal(body.service, "queueless-api");
    assert.equal(typeof body.environment, "string");
    assert.equal(typeof body.uptimeSeconds, "number");
    assert.ok(body.uptimeSeconds >= 0);
    assert.equal(Number.isNaN(Date.parse(body.timestamp)), false);
  });

  it("returns 404 JSON for unknown routes", async () => {
    const response = await fetch(`${baseUrl}/api/does-not-exist`);
    assert.equal(response.status, 404);

    const body = (await response.json()) as { error: string; message: string };
    assert.equal(body.error, "Not Found");
    assert.match(body.message, /GET \/api\/does-not-exist/);
  });
});
