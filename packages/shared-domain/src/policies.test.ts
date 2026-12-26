import assert from "node:assert/strict";
import test from "node:test";
import { failClosedPolicies, isFailClosed } from "./policies.js";

test("all institutional policies remain fail-closed by default", () => {
  for (const [name, state] of Object.entries(failClosedPolicies)) {
    assert.equal(state, "UNCONFIGURED");
    assert.equal(isFailClosed(name as keyof typeof failClosedPolicies), true);
  }
});
