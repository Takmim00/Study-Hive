import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { sessionId } = await params;
    const { rejectCollection } = await getCollections();
    const result = await rejectCollection.findOne({ sessionId });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch rejection", details: error.message },
      { status: 500 }
    );
  }
}
