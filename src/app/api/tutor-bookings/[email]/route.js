import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { email } = await params;
    const decodedEmail = decodeURIComponent(email);
    const { bookedCollection, tutorCollection } = await getCollections();

    // Find all sessions created by this tutor
    const tutorSessions = await tutorCollection
      .find({ email: decodedEmail })
      .toArray();
    const sessionIds = tutorSessions.map((s) => s._id.toString());

    // Match bookings either by tutorEmail OR by sessionId belonging to this tutor
    const bookings = await bookedCollection
      .find({
        $or: [
          { tutorEmail: decodedEmail },
          ...(sessionIds.length > 0 ? [{ sessionId: { $in: sessionIds } }] : []),
        ],
      })
      .toArray();

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tutor bookings", details: error.message },
      { status: 500 }
    );
  }
}
