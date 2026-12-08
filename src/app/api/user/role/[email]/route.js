import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/auth";
import { getCollections } from "@/lib/mongodb";

export async function PATCH(request, { params }) {
  try {
    const { errorResponse } = await verifyAdminRequest(request);
    if (errorResponse) return errorResponse;

    const { email } = await params;
    const { role } = await request.json();
    const { userCollection } = await getCollections();
    const filter = { email: decodeURIComponent(email) };
    const updateDoc = {
      $set: { role },
    };
    const result = await userCollection.updateOne(filter, updateDoc);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update user role", details: error.message },
      { status: 500 }
    );
  }
}
