import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { reviewCollection } = await getCollections();
    const result = await reviewCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch reviews", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { reviewCollection } = await getCollections();
    const reviewData = await request.json();
    const result = await reviewCollection.insertOne(reviewData);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to post review", details: error.message },
      { status: 500 }
    );
  }
}
