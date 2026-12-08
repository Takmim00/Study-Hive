import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const { metarialCollection } = await getCollections();
    const result = await metarialCollection.deleteOne({
      _id: new ObjectId(id),
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete material", details: error.message },
      { status: 500 }
    );
  }
}
