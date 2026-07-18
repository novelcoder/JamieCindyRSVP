import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("includes the complete reception RSVP experience", async () => {
  const [page, form, layout, schema, eventRoute, rsvpRoute] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/rsvp-form.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("db/schema.ts", root), "utf8"),
    readFile(new URL("app/api/event/route.ts", root), "utf8"),
    readFile(new URL("app/api/rsvp/route.ts", root), "utf8"),
  ]);

  assert.match(page, /Jamie/);
  assert.match(page, /Cindy/);
  assert.match(page, /October/);
  assert.match(page, /6:00 PM/);
  assert.match(form, /Will you join us\?/);
  assert.match(form, /firstName/);
  assert.match(form, /lastName/);
  assert.match(form, /phone/);
  assert.match(form, /not_attending/);
  assert.match(layout, /Wedding Reception RSVP/);
  assert.match(schema, /receptionDetails/);
  assert.match(schema, /rsvpResponses/);
  assert.match(eventRoute, /reception_details/);
  assert.match(rsvpRoute, /INSERT INTO rsvp_responses/);
  assert.doesNotMatch(page + form + layout, /codex-preview|react-loading-skeleton/i);

  await access(new URL("public/og.jpg", root));
  await access(new URL("drizzle/0000_lucky_vampiro.sql", root));
  await access(new URL("dist/server/index.js", root));
});
