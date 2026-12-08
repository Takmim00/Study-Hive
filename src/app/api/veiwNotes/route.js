import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request) {
  try {
    const email = request.nextUrl.searchParams.get("email");
    const { noteCollection } = await getCollections();
    const result = await noteCollection.find({ studentEmail: email }).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch notes", details: error.message },
      { status: 500 }
    );
  }
}
