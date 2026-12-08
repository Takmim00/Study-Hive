import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { tutorCollection } = await getCollections();
    const allApproved = await tutorCollection
      .find({ status: "Approved" })
      .toArray();

    const now = new Date();
    const sorted = allApproved.sort((a, b) => {
      const aOpen = new Date(a.registrationEndDate) >= now ? 1 : 0;
      const bOpen = new Date(b.registrationEndDate) >= now ? 1 : 0;
      if (aOpen !== bOpen) return bOpen - aOpen; // Open sessions first
      return new Date(b.registrationEndDate) - new Date(a.registrationEndDate);
    });

    return NextResponse.json(sorted.slice(0, 6));
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch limited tutors", details: error.message },
      { status: 500 }
    );
  }
}
