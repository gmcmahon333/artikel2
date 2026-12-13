import test from "node:test";
import assert from "node:assert/strict";
import { readAllUserRows } from "./supabasePagination.js";

function makeClient(rows, { cap = 1000, failPage, failError, noAdvance = false } = {}) {
  const requests = [];
  return {
    requests,
    from(table) {
      assert.ok(["cards", "case_cards", "reviews"].includes(table));
      const req = { table };
      requests.push(req);
      const query = {
        select(columns) { assert.equal(columns, "*"); return query; },
        eq(key, value) { assert.equal(key, "user_id"); req.userId = value; return query; },
        order(key, options) {
          assert.equal(key, "id");
          assert.deepEqual(options, { ascending: true });
          return query;
        },
        gt(key, value) { assert.equal(key, "id"); req.after = value; return query; },
        async limit(count) {
          if (requests.length === failPage) return { data: null, error: failError };
          return { error: null, data: rows
            .filter(row => row.user_id === req.userId && (noAdvance || req.after === undefined || row.id > req.after))
            .sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
            .slice(0, Math.min(cap, count)) };
        },
      };
      return query;
    },
  };
}

test("loads all 1,500 text IDs, with schedules, below a lower API row cap", async () => {
  const deck = Array.from({ length: 1500 }, (_, i) => ({
    id: "seed-" + String(i).padStart(4, "0"), user_id: "learner",
    article_state: { reps: i % 8 },
  }));
  const client = makeClient([{ id: "private", user_id: "other" }, ...deck.toReversed()], { cap: 137 });
  const result = await readAllUserRows(client, "cards", "learner");
  assert.deepEqual(result, { data: deck, error: null });
  assert.equal(client.requests.length, 12);
  assert.equal(client.requests[1].after, deck[136].id);
});

test("handles a completely empty table and numeric review IDs", async () => {
  const reviews = [{ id: 0, user_id: "learner" }, { id: 1, user_id: "learner" }];
  const client = makeClient(reviews, { cap: 1 });
  assert.deepEqual(await readAllUserRows(client, "reviews", "learner"), { data: reviews, error: null });
  assert.equal(client.requests[1].after, 0);
  assert.deepEqual(await readAllUserRows(makeClient([]), "case_cards", "learner"), { data: [], error: null });
});

test("never returns partial data if a later request fails", async () => {
  const error = { code: "PGRST205", message: "missing table" };
  const client = makeClient([{ id: "reviewed-a", user_id: "learner" }], { failPage: 2, failError: error });
  assert.deepEqual(await readAllUserRows(client, "case_cards", "learner"), { data: null, error });
});

test("errors instead of retrying a non-advancing cursor forever", async () => {
  const client = makeClient([{ id: "reviewed-a", user_id: "learner" }], { noAdvance: true });
  await assert.rejects(readAllUserRows(client, "case_cards", "learner"), /advance/);
});
