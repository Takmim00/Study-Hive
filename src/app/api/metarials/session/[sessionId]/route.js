import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { sessionId } = await params;
    const { metarialCollection } = await getCollections();
    const materials = await metarialCollection.find({ sessionId }).toArray();
    return NextResponse.json(materials);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch session materials", details: error.message },
      { status: 500 }
    );
  }
}
