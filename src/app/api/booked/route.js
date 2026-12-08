import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { bookedCollection } = await getCollections();
    const result = await bookedCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch booked sessions", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { bookedCollection } = await getCollections();
    const bookedData = await request.json();
    const result = await bookedCollection.insertOne(bookedData);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to book session", details: error.message },
      { status: 500 }
    );
  }
}
