import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { metarialCollection } = await getCollections();
    const result = await metarialCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch materials", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { metarialCollection } = await getCollections();
    const tutorData = await request.json();
    const result = await metarialCollection.insertOne(tutorData);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to upload material", details: error.message },
      { status: 500 }
    );
  }
}
