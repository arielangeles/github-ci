const test = require("node:test");
const assert = require("node:assert");
const server = require("./server");

test("healthz returns ok", async (t) => {
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}/healthz`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});
