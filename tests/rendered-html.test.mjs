import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("includes the complete RSVP experience with a hardcoded venue", async () => {
  const [page, form, layout, appwrite, rsvpRoute, envExample, config, css, calendar] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/rsvp-form.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("lib/appwrite-server.ts", root), "utf8"),
    readFile(new URL("app/api/rsvp/route.ts", root), "utf8"),
    readFile(new URL(".env.example", root), "utf8"),
    readFile(new URL("appwrite.config.json", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
    readFile(new URL("public/jamie-cindy-reception.ics", root), "utf8"),
  ]);

  assert.match(page, /Jamie/);
  assert.match(page, /Cindy/);
  assert.match(page, /href="#rsvp-form"/);
  assert.match(page, /Send RSVP/);
  assert.match(form, /id="rsvp-form"/);
  assert.match(page, /October/);
  assert.match(page, /6:00 PM/);
  assert.match(css, /\/images\/glacial-till\.jpg/);
  assert.match(css, /\/images\/am-fm-band\.jpg/);
  assert.match(form, /Live music by/);
  assert.match(form, /Glacial Till/);
  assert.match(form, /344 S 2nd Rd, Bennet, NE 68317/);
  assert.match(form, /google\.com\/maps\/search/);
  assert.match(form, /Add to calendar/);
  assert.match(form, /jamie-cindy-reception\.ics/);
  assert.match(form, /A small request/);
  assert.match(form, /bring no cards or gifts/);
  assert.match(form, /look forward to sharing the evening with you/);
  assert.match(form, /October 23, 2026 at 6:00/);
  assert.doesNotMatch(form, /6:00 PM CST · 5 hours/);
  assert.match(calendar, /DTSTART;TZID=America\/Chicago:20261023T180000/);
  assert.match(calendar, /DTEND;TZID=America\/Chicago:20261023T230000/);
  assert.match(form, /AM\/FM/);
  assert.match(form, /light appetizers/);
  assert.match(form, /dancing all night long/);
  assert.doesNotMatch(form, /Dinner/);
  assert.doesNotMatch(page, /band-snapshot/);
  assert.match(form, /Will you join us\?/);
  assert.match(form, /firstName/);
  assert.match(form, /lastName/);
  assert.match(form, /phone/);
  assert.match(form, /not_attending/);
  assert.match(form, /numberAttending/);
  assert.match(form, /max=\{5\}/);
  assert.match(form, /phoneIsValid/);
  assert.match(form, /formCanSubmit/);
  assert.match(form, /firstName\.trim\(\)\.length > 0/);
  assert.match(form, /lastName\.trim\(\)\.length > 0/);
  assert.match(form, /Joyfully accepts/);
  assert.match(form, /Regretfully declines/);
  assert.match(form, /name and phone number required\./);
  assert.match(form, /type="submit"/);
  assert.match(form, /disabled=\{responseButtonsDisabled\}/);
  assert.match(form, /tabIndex=\{responseButtonsDisabled \? -1 : 0\}/);
  assert.match(form, /const formElement = event\.currentTarget/);
  assert.match(form, /formElement\.reset\(\)/);
  assert.match(layout, /Wedding Reception RSVP/);
  assert.match(appwrite, /new TablesDB/);
  assert.match(appwrite, /upsertRow/);
  assert.match(appwrite, /rowId: data\.phone/);
  assert.doesNotMatch(appwrite, /listRows|getReceptionDetails|reception_details/);
  assert.match(rsvpRoute, /createRsvpResponse/);
  assert.match(rsvpRoute, /normalizePhoneNumber/);
  assert.match(rsvpRoute, /attendance === "not_attending" \? 0/);
  assert.match(envExample, /RSVP_APPWRITE_API_KEY/);
  assert.doesNotMatch(envExample, /RSVP_APPWRITE_RECEPTION_TABLE_ID/);
  assert.match(config, /6a0b4638002a71c2b8ec/);
  assert.match(config, /numberAttending/);
  assert.doesNotMatch(appwrite + rsvpRoute, /cloudflare:workers|D1Database|drizzle/i);
  assert.doesNotMatch(page + form + layout, /codex-preview|react-loading-skeleton/i);

  await access(new URL("public/og.jpg", root));
  await access(new URL("public/images/glacial-till.jpg", root));
  await access(new URL("public/images/am-fm-band.jpg", root));
  await access(new URL("public/jamie-cindy-reception.ics", root));
  await access(new URL(".next/BUILD_ID", root));
});
