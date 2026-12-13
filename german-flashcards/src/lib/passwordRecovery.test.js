import assert from "node:assert/strict";
import test from "node:test";
import { changeRecoveredPassword, readAuthCallback, requestPasswordReset } from "./passwordRecovery.js";

test("request uses the app root, trims email, and localizes provider failures", async () => {
  const calls = [];
  await requestPasswordReset({ resetPasswordForEmail(...args) {
    calls.push(args);
    return { error: null };
  } }, "  person@example.test  ", "https://artikel2.vercel.app");
  assert.deepEqual(calls, [["person@example.test", { redirectTo: "https://artikel2.vercel.app/" }]]);
  await assert.rejects(requestPasswordReset({ resetPasswordForEmail: () => ({
    error: new Error("provider error"),
  }) }, "person@example.test", "https://artikel2.vercel.app"), /Link konnte nicht angefordert/);
});

test("recognizes recovery links without interpreting a normal sign-in as recovery", () => {
  assert.equal(readAuthCallback({ hash: "#access_token=fake&type=recovery", search: "" }), "recovery");
  assert.equal(readAuthCallback({ hash: "#type=recovery&error_code=otp_expired", search: "" }), "error");
  assert.equal(readAuthCallback({ hash: "#type=signup", search: "" }), null);
});

test("mismatch and short passwords do not reach the provider; successful update preserves the password", async () => {
  const updates = [];
  const auth = { updateUser(input) { updates.push(input); return { error: null }; } };
  await assert.rejects(changeRecoveredPassword(auth, "short", "short"), /mindestens 6/);
  await assert.rejects(changeRecoveredPassword(auth, "first-value", "second-value"), /stimmen nicht/);
  assert.equal(updates.length, 0);
  await changeRecoveredPassword(auth, "  valid password!  ", "  valid password!  ");
  assert.deepEqual(updates, [{ password: "  valid password!  " }]);
});

test("a failed update does not report password change success", async () => {
  const auth = { updateUser: () => ({ error: { code: "session_expired" } }) };
  await assert.rejects(changeRecoveredPassword(auth, "correct-length", "correct-length"), /Link ist nicht mehr gültig/);
});
