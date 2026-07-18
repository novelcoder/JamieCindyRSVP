import { ensureDatabase } from "../../../db";

export async function GET() {
  try {
    const database = await ensureDatabase();
    const row = await database
      .prepare("SELECT venue_name AS venueName, address FROM reception_details WHERE id = ?")
      .bind(1)
      .first<{ venueName: string; address: string }>();

    if (!row || (!row.venueName && !row.address)) {
      return Response.json(null);
    }

    return Response.json(row);
  } catch {
    return Response.json({ message: "Reception details are temporarily unavailable." }, { status: 503 });
  }
}
