import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const receptionDetails = sqliteTable("reception_details", {
  id: integer("id").primaryKey(),
  venueName: text("venue_name").notNull().default(""),
  address: text("address").notNull().default(""),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const rsvpResponses = sqliteTable("rsvp_responses", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  attendance: text("attendance", { enum: ["attending", "not_attending"] }).notNull(),
  recordedAt: text("recorded_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
