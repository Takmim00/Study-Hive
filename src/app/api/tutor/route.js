import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request) {
  try {
    const search = request.nextUrl.searchParams.get("search") || "";
    const sortBy = request.nextUrl.searchParams.get("sortBy") || "registrationFee";
    const order = request.nextUrl.searchParams.get("order") === "desc" ? -1 : 1;

    const { tutorCollection } = await getCollections();
    const query = {
      sessionTitle: {
        $regex: new RegExp(search),
        $options: "i",
      },
    };
    const sortOptions = {};
    if (sortBy) {
      sortOptions[sortBy] = order;
    }

    const result = await tutorCollection.find(query).sort(sortOptions).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to search sessions", details: error.message },
      { status: 500 }
    );
  }
}
