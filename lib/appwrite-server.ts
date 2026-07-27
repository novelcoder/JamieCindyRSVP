import "server-only";

import { Client, Models, Query, TablesDB } from "node-appwrite";

const endpoint = process.env.RSVP_APPWRITE_ENDPOINT || "https://sfo.cloud.appwrite.io/v1";
const projectId = process.env.RSVP_APPWRITE_PROJECT_ID || "6a0b4638002a71c2b8ec";
const databaseId = process.env.RSVP_APPWRITE_DATABASE_ID || "6a5c0c4200164a709246";
const receptionTableId = process.env.RSVP_APPWRITE_RECEPTION_TABLE_ID || "reception_details";
const responsesTableId = process.env.RSVP_APPWRITE_RESPONSES_TABLE_ID || "rsvp_responses";

type ReceptionDetailsRow = Models.Row & {
  venueName: string;
  address: string;
};

type RsvpResponseRow = Models.Row & {
  firstName: string;
  lastName: string;
  phone: string;
  attendance: "attending" | "not_attending";
  numberAttending: number;
};

function getTables() {
  const apiKey = process.env.RSVP_APPWRITE_API_KEY;

  if (!apiKey) {
    throw new Error("RSVP_APPWRITE_API_KEY is not configured");
  }

  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey);

  return new TablesDB(client);
}

export async function getReceptionDetails() {
  const result = await getTables().listRows<ReceptionDetailsRow>({
    databaseId,
    tableId: receptionTableId,
    queries: [Query.limit(1)],
    total: false,
    ttl: 0,
  });

  const row = result.rows[0];
  if (!row || (!row.venueName && !row.address)) return null;

  return {
    venueName: row.venueName,
    address: row.address,
  };
}

export async function getTotalAttending() {
  const tables = getTables();
  const pageSize = 100;
  let offset = 0;
  let total = 0;

  while (true) {
    const result = await tables.listRows<RsvpResponseRow>({
      databaseId,
      tableId: responsesTableId,
      queries: [Query.select(["numberAttending"]), Query.limit(pageSize), Query.offset(offset)],
      total: false,
      ttl: 0,
    });

    for (const row of result.rows) {
      total += row.numberAttending ?? 0;
    }

    if (result.rows.length < pageSize) break;
    offset += pageSize;
  }

  return total;
}

export async function createRsvpResponse(data: {
  firstName: string;
  lastName: string;
  phone: string;
  attendance: "attending" | "not_attending";
  numberAttending: number;
}) {
  return getTables().upsertRow<RsvpResponseRow>({
    databaseId,
    tableId: responsesTableId,
    rowId: data.phone,
    data,
    permissions: [],
  });
}
