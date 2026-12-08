import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { tutorCollection } = await getCollections();
    const result = await tutorCollection.find().limit(6).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch limited tutors", details: error.message },
      { status: 500 }
    );
  }
}
