import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { sessionId } = await params;
    const { reviewCollection } = await getCollections();
    const result = await reviewCollection.find({ sessionId }).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch session reviews", details: error.message },
      { status: 500 }
    );
  }
}
