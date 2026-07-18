import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("includes the complete Appwrite-backed RSVP experience", async () => {
  const [page, form, layout, appwrite, eventRoute, rsvpRoute, envExample, config] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/rsvp-form.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("lib/appwrite-server.ts", root), "utf8"),
    readFile(new URL("app/api/event/route.ts", root), "utf8"),
    readFile(new URL("app/api/rsvp/route.ts", root), "utf8"),
    readFile(new URL(".env.example", root), "utf8"),
    readFile(new URL("appwrite.config.json", root), "utf8"),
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
  assert.match(appwrite, /new TablesDB/);
  assert.match(appwrite, /createRow/);
  assert.match(appwrite, /listRows/);
  assert.match(eventRoute, /getReceptionDetails/);
  assert.match(rsvpRoute, /createRsvpResponse/);
  assert.match(envExample, /RSVP_APPWRITE_API_KEY/);
  assert.match(config, /6a0b4638002a71c2b8ec/);
  assert.doesNotMatch(appwrite + eventRoute + rsvpRoute, /cloudflare:workers|D1Database|drizzle/i);
  assert.doesNotMatch(page + form + layout, /codex-preview|react-loading-skeleton/i);

  await access(new URL("public/og.jpg", root));
  await access(new URL(".next/BUILD_ID", root));
});
