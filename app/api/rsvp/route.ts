import { createRsvpResponse } from "../../../lib/appwrite-server";

type Submission = {
  firstName?: unknown;
  lastName?: unknown;
  phone?: unknown;
  attendance?: unknown;
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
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
  const phone = cleanText(body.phone, 30);
  const attendance = body.attendance;

  if (!firstName || !lastName || !phone) {
    return Response.json({ message: "Please enter your name and phone number." }, { status: 400 });
  }

  if (attendance !== "attending" && attendance !== "not_attending") {
    return Response.json({ message: "Please choose whether you’ll be attending." }, { status: 400 });
  }

  if (phone.replace(/\D/g, "").length < 7) {
    return Response.json({ message: "Please enter a valid phone number." }, { status: 400 });
  }

  try {
    await createRsvpResponse({ firstName, lastName, phone, attendance });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Unable to save RSVP response to Appwrite", error);
    return Response.json({ message: "We couldn’t save your response. Please try again." }, { status: 503 });
  }
}
