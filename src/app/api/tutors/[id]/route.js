import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollections } from "@/lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { tutorCollection } = await getCollections();
    const result = await tutorCollection.findOne({ _id: new ObjectId(id) });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tutor session", details: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { tutorCollection } = await getCollections();
    const filter = { _id: new ObjectId(id) };

    const allowedFields = [
      "status",
      "registrationFee",
      "sessionTitle",
      "sessionDescription",
      "category",
      "sessionImage",
      "registrationStartDate",
      "registrationEndDate",
      "classStartTime",
      "classEndTime",
      "sessionDuration",
    ];

    const updateFields = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) {
        updateFields[key] = body[key];
      }
    }

    const result = await tutorCollection.updateOne(filter, {
      $set: updateFields,
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update tutor session", details: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const { tutorCollection } = await getCollections();
    const result = await tutorCollection.deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete tutor session", details: error.message },
      { status: 500 }
    );
  }
}
