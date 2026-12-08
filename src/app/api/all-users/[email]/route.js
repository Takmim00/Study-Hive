import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { email } = await params;
    const search = request.nextUrl.searchParams.get("search") || "";
    const { userCollection } = await getCollections();
    const query = {
      email: { $ne: decodeURIComponent(email) },
      $or: [
        {
          name: {
            $regex: new RegExp(search),
            $options: "i",
          },
        },
        {
          email: {
            $regex: new RegExp(search),
            $options: "i",
          },
        },
      ],
    };
    const users = await userCollection.find(query).toArray();
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch users", details: error.message },
      { status: 500 }
    );
  }
}
