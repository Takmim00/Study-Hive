import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { email } = await params;
    const { userCollection } = await getCollections();
    const result = await userCollection.findOne({
      email: decodeURIComponent(email),
    });
    return NextResponse.json({ role: result?.role || "student" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch user role", details: error.message },
      { status: 500 }
    );
  }
}
