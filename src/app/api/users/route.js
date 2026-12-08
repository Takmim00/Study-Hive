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

    if (!user?.email) {
      return NextResponse.json(
        { success: false, message: "Email is required." },
        { status: 400 }
      );
    }

    const existingUser = await userCollection.findOne({ email: user.email });
    if (existingUser) {
      return NextResponse.json({
        success: true,
        existed: true,
        message: "Welcome back!",
      });
    }

    const result = await userCollection.insertOne({
      name: user.name || user.displayName || "StudyHive User",
      email: user.email,
      photo: user.photo || user.photoURL || "",
      role: user.role || "student",
      timestamp: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Account created successfully!",
      result,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to add user", details: error.message },
      { status: 500 }
    );
  }
}
