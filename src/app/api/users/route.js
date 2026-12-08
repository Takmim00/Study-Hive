import { NextResponse } from "next/server";
import { getCollections } from "@/lib/mongodb";

export async function GET() {
  try {
    const { userCollection } = await getCollections();
    const result = await userCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch users", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { userCollection } = await getCollections();
    const user = await request.json();
    const query = { email: user.email };

    const existingUser = await userCollection.findOne(query);
    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: "User already exists.",
      });
    }

    const result = await userCollection.insertOne({
      name: user.name,
      email: user.email,
      photo: user.photo,
      role: user.role,
      timestamp: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "User added successfully.",
      result,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to add user", details: error.message },
      { status: 500 }
    );
  }
}
