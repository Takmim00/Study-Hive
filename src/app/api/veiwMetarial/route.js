import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request) {
  try {
    const email = request.nextUrl.searchParams.get("email");
    const { metarialCollection } = await getCollections();
    const query = email
      ? { $or: [{ tutorEmail: email }, { email }] }
      : {};
    const sessions = await metarialCollection.find(query).toArray();
    return NextResponse.json(sessions);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch materials", details: error.message },
      { status: 500 }
    );
  }
}
