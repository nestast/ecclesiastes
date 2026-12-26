import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "./config.js";

test("memory persistence is allowed in development and test", () => {
  assert.equal(loadConfig({ NODE_ENV: "development" }).persistenceMode, "memory");
  assert.equal(loadConfig({ NODE_ENV: "test" }).persistenceMode, "memory");
});

test("memory persistence is rejected in staging and production", () => {
  for (const environment of ["staging", "production"]) {
    assert.throws(
      () => loadConfig({ NODE_ENV: environment }),
      new RegExp(`Memory persistence is forbidden in ${environment}`)
    );
  }
});

test("Prisma mode cannot be selected before an authorized adapter exists", () => {
  assert.throws(
    () => loadConfig({ NODE_ENV: "development", PERSISTENCE_MODE: "prisma-selected" }),
    /Prisma persistence is not implemented/
  );
});

test("invalid API ports are rejected", () => {
  assert.throws(
    () => loadConfig({ NODE_ENV: "development", API_PORT: "70000" }),
    /API_PORT must be an integer/
  );
});
