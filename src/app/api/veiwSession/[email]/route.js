import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { email } = await params;
    const { tutorCollection } = await getCollections();
    const sessions = await tutorCollection
      .find({ email: decodeURIComponent(email) })
      .toArray();
    return NextResponse.json(sessions);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch sessions by email", details: error.message },
      { status: 500 }
    );
  }
}
