import test from "node:test";
import assert from "node:assert/strict";
import { validateMessage, draftUrl, submitMessage } from "../src/services/contact.js";

const fields = { name: "Test Visitor", email: "test@example.org", subject: "A & B?", message: "Hello Dipan, কেমন আছো?" };

test("Valid and invalid contact fields", () => {
  assert.deepEqual(validateMessage(fields), {});
  assert.equal(Object.keys(validateMessage({ name: "", email: "bad", subject: "a\nb", message: "short" })).length, 4);
});

test("Email draft preserves Unicode and special characters", () => {
  const url = new URL(draftUrl("test@example.org", fields));
  assert.equal(url.searchParams.get("subject"), fields.subject);
  assert.ok(url.searchParams.get("body").includes(fields.message));
});

test("Submission responses and missing ID, without sending email", async t => {
  let status = 200;
  const spy = t.mock.method(globalThis, "fetch", async () => ({
    ok: status === 200, status, json: async () => ({ ok: true }),
  }));
  await assert.rejects(submitMessage("", fields));
  assert.equal(spy.mock.callCount(), 0);
  for (const [code, expected] of [[200, "accepted"], [429, "limited"], [500, "HTTP 500"]]) {
    status = code;
    assert.equal(await submitMessage("testonly", fields), expected);
  }
});

test("Full endpoint works, incorrect hosts and example IDs never receive messages", async t => {
  const spy = t.mock.method(globalThis, "fetch", async () => ({ ok: true, status: 200, json: async () => ({ok:true}) }));
  await assert.rejects(submitMessage("https://example.org/f/testonly", fields));
  await assert.rejects(submitMessage("abcdefgh", fields));
  assert.equal(await submitMessage(" https://formspree.io/f/testonly/ ", fields), "accepted");
  assert.equal(spy.mock.callCount(), 1);
  const [url, options] = spy.mock.calls[0].arguments;
  assert.equal(url, "https://formspree.io/f/testonly");
  assert.equal(options.body.get("message"), fields.message);
});

test("Separate provider errors, network failures and unexpected success payloads", async t => {
  const replies = [
    { ok: false, status: 404, json: async () => ({}) },
    { ok: false, status: 422, json: async () => ({errors:[{code:"TYPE_EMAIL"}]}) },
    { ok: true, status: 200, json: async () => ({}) },
  ];
  t.mock.method(globalThis, "fetch", async () => {
    if (!replies.length) throw new Error("Offline");
    return replies.shift();
  });
  for (const expected of ["missing", "HTTP 422 · TYPE_EMAIL", "unconfirmed", "network"])
    assert.equal(await submitMessage("testonly", fields), expected);
});
