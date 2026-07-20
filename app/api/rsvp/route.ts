import { createRsvpResponse } from "../../../lib/appwrite-server";

type Submission = {
  firstName?: unknown;
  lastName?: unknown;
  phone?: unknown;
  attendance?: unknown;
  numberAttending?: unknown;
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizePhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 10) return digits;
  if (digits.length === 11 && digits.startsWith("1")) return digits.slice(1);

  return null;
}

export async function POST(request: Request) {
  let body: Submission;

  try {
    body = (await request.json()) as Submission;
  } catch {
    return Response.json({ message: "Please complete the RSVP form." }, { status: 400 });
  }

  const firstName = cleanText(body.firstName, 80);
  const lastName = cleanText(body.lastName, 80);
  const phone = normalizePhoneNumber(cleanText(body.phone, 30));
  const attendance = body.attendance;

  if (!firstName || !lastName || !phone) {
    return Response.json(
      { message: "Please enter your name and a valid 10-digit phone number." },
      { status: 400 },
    );
  }

  if (attendance !== "attending" && attendance !== "not_attending") {
    return Response.json({ message: "Please choose whether you’ll be attending." }, { status: 400 });
  }

  const requestedNumberAttending = Number(body.numberAttending);
  const numberAttending = attendance === "not_attending" ? 0 : requestedNumberAttending;

  if (
    attendance === "attending" &&
    (!Number.isInteger(numberAttending) || numberAttending < 1 || numberAttending > 5)
  ) {
    return Response.json(
      { message: "Please enter how many people will be attending." },
      { status: 400 },
    );
  }

  try {
    await createRsvpResponse({ firstName, lastName, phone, attendance, numberAttending });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Unable to save RSVP response to Appwrite", error);
    return Response.json({ message: "We couldn’t save your response. Please try again." }, { status: 503 });
  }
}
