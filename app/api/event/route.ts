import { getReceptionDetails } from "../../../lib/appwrite-server";

export async function GET() {
  try {
    return Response.json(await getReceptionDetails());
  } catch (error) {
    console.error("Unable to load reception details from Appwrite", error);
    return Response.json({ message: "Reception details are temporarily unavailable." }, { status: 503 });
  }
}
