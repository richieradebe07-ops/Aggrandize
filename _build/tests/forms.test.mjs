import test from "node:test";
import assert from "node:assert/strict";
import contact from "../../api/contact.js";

const person = { name: "Test", email: "client@example.com", consent: true };
const forms = [
  ["contact", contact, { ...person, projectDetails: "A site" }],
];
const ok = () => Response.json({ id: "x" });
const refused = () => Response.json({ name: "validation_error", message: "no" }, { status: 403 });

// Runs a form with Resend's network call replaced; answers are used in order.
async function submit(handler, body, answers) {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => answers.shift()();
  process.env.RESEND_API_KEY = "test";
  const res = { status(code) { this.code = code; return this; }, json(data) { this.data = data; }, setHeader() {} };
  try {
    await handler({ method: "POST", headers: { "x-forwarded-for": String(Math.random()) }, body }, res);
  } finally {
    globalThis.fetch = realFetch;
  }
  return res;
}

for (const [name, handler, body] of forms) {
  test(`${name}: says sent when the enquiry reached the studio`, async () => {
    assert.equal((await submit(handler, body, [ok, ok])).code, 200);
  });
  test(`${name}: reports an error when the enquiry email is refused`, async () => {
    const res = await submit(handler, body, [refused, ok]);
    assert.equal(res.code, 502);
    assert.ok(res.data.error);
  });
  test(`${name}: still says sent when only the client's copy is refused`, async () => {
    assert.equal((await submit(handler, body, [ok, refused])).code, 200);
  });
}

test("contact: refused unless the terms box is ticked", async () => {
  for (const consent of [false, undefined, "on"]) {
    const res = await submit(contact, { ...person, projectDetails: "A site", consent }, []);
    assert.equal(res.code, 400);
    assert.match(res.data.error, /Terms/);
  }
});
