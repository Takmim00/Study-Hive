import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { tutorCollection } = await getCollections();
    const result = await tutorCollection.find().toArray();
    const now = new Date();
    result.sort((a, b) => {
      const aOpen = new Date(a.registrationEndDate) >= now ? 1 : 0;
      const bOpen = new Date(b.registrationEndDate) >= now ? 1 : 0;
      if (aOpen !== bOpen) return bOpen - aOpen;
      return new Date(b.registrationEndDate) - new Date(a.registrationEndDate);
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tutors", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { tutorCollection } = await getCollections();
    const tutorData = await request.json();
    const result = await tutorCollection.insertOne(tutorData);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create study session", details: error.message },
      { status: 500 }
    );
  }
}
