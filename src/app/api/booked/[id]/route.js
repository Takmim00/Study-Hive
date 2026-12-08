import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { bookedCollection } = await getCollections();
    const result = await bookedCollection.findOne({ _id: new ObjectId(id) });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch booked session", details: error.message },
      { status: 500 }
    );
  }
}
