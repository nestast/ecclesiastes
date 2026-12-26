import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "./app.js";

async function request(app: ReturnType<typeof createApp>, path: string) {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  assert(address && typeof address === "object");
  const response = await fetch(`http://127.0.0.1:${address.port}${path}`);
  const body = await response.json();
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
  return { response, body };
}

test("health reports memory mode and PostgreSQL not authorized", async () => {
  const app = createApp("memory");
  const { response, body } = await request(app, "/api/health");
  assert.equal(response.status, 200);
  assert.deepEqual(body, {
    status: "ok",
    persistence: "memory",
    postgresAuthorized: false
  });
});

test("member directory remains fail-closed", async () => {
  const app = createApp("memory");
  const { response, body } = await request(app, "/api/members/directory");
  assert.equal(response.status, 403);
  assert.equal(body.code, "IDENTITY_REVIEW_POLICY_UNCONFIGURED");
});

test("entity access refuses persistence while PostgreSQL is unauthorized", async () => {
  const app = createApp("memory");
  const { response, body } = await request(app, "/api/entities");
  assert.equal(response.status, 503);
  assert.equal(body.code, "PERSISTENCE_NOT_AUTHORIZED");
});
