import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { rejectCollection } = await getCollections();
    const result = await rejectCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch rejections", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { rejectCollection } = await getCollections();
    const rejectData = await request.json();
    const result = await rejectCollection.insertOne(rejectData);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to record rejection", details: error.message },
      { status: 500 }
    );
  }
}
