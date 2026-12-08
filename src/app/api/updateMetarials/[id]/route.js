import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const tutorData = await request.json();
    const { tutorCollection } = await getCollections();
    const result = await tutorCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: tutorData },
      { upsert: true }
    );
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update tutor material", details: error.message },
      { status: 500 }
    );
  }
}
