import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const noteData = await request.json();
    const { noteCollection } = await getCollections();
    const result = await noteCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: noteData },
      { upsert: true }
    );
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update note", details: error.message },
      { status: 500 }
    );
  }
}
