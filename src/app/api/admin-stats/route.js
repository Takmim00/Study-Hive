import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { userCollection, bookedCollection, metarialCollection } =
      await getCollections();
    const user = await userCollection.estimatedDocumentCount();
    const booked = await bookedCollection.estimatedDocumentCount();
    const metarials = await metarialCollection.estimatedDocumentCount();
    return NextResponse.json({ user, booked, metarials });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch admin stats", details: error.message },
      { status: 500 }
    );
  }
}
