import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const metarialData = await request.json();
    const { metarialCollection } = await getCollections();
    const result = await metarialCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: metarialData },
      { upsert: true }
    );
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update material", details: error.message },
      { status: 500 }
    );
  }
}
