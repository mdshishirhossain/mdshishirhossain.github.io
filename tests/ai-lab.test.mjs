import test from "node:test";
import assert from "node:assert/strict";
import { plan, triage, search, passages, snapshot } from "../src/lib/ai-lab.ts";

test("planner adapts to changed stops and detects disconnection", () => {
  assert.deepEqual(plan(0, []), { path: [0, 1, 4], minutes: 10 });
  assert.deepEqual(plan(0, [1]), { path: [0, 2, 3, 4], minutes: 14 });
  assert.equal(plan(2, [1, 3]).minutes, 11);
  assert.equal(plan(0, [1, 2]), null);
  assert.equal(plan(4, []).minutes, 0);
});
test("routing requires evidence from exactly one queue", () => {
  for (const [message, queue] of [
    ["Card charged twice", "Billing"], ["Account locked", "Access"],
    ["Package is late", "Delivery"], ["Missing payment refund", "Manual review"],
    ["Hello", "Manual review"], ["card card", "Manual review"],
  ]) assert.equal(triage(message).queue, queue);
});
test("retrieval handles missing evidence and skips fenced code", () => {
  assert.equal(search("React hook", snapshot)[0], "React and Next.js");
  assert.equal(search("embed a demo", snapshot)[0], "Build without code");
  assert.equal(search("tax refunds", snapshot), undefined);
  assert.equal(passages("## Run\n```js\n" + "code ".repeat(15) + "\n```").length, 0);
});
