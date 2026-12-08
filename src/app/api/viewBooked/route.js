import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request) {
  try {
    const email = request.nextUrl.searchParams.get("email");
    const { bookedCollection } = await getCollections();
    const result = await bookedCollection.find({ email }).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch booked sessions", details: error.message },
      { status: 500 }
    );
  }
}
