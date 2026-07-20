# Jamie & Cindy Reception RSVP

A Next.js RSVP site backed by Appwrite TablesDB and ready for Appwrite Sites.

## Appwrite resources

- Project: `6a0b4638002a71c2b8ec`
- Region: `sfo`
- Database: `6a5c0c4200164a709246` (`RSVP`)
- Venue table: `reception_details`
- Response table: `rsvp_responses`

The database tables intentionally have no public permissions. Browser requests go through the server-side Next.js API routes, which authenticate to Appwrite with a server API key.

RSVP phone numbers are normalized to 10 digits and used as the Appwrite row ID. A later response from the same phone number updates that row instead of creating a duplicate. `numberAttending` is stored as an integer and is always set to `0` when the response is declining.

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Create an Appwrite API key with `rows.read` and `rows.write` scopes.
3. Set that value as `RSVP_APPWRITE_API_KEY` in `.env.local`.
4. Run:

```bash
npm install
npm run dev
```

Never commit `.env.local` or an Appwrite API key.

## Appwrite Sites

Connect the GitHub repository in Appwrite Sites and select this branch for the first deployment.

- Framework: Next.js
- Rendering: SSR
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `.next`

Add the variables from `.env.example` under the Site's environment variables. Mark `RSVP_APPWRITE_API_KEY` as secret, then deploy.

The venue card displays a fallback until at least one row exists in `reception_details`.

## Validation

```bash
npm run build
npm test
```
