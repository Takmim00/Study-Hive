import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(request) {
  try {
    const user = await request.json();
    const token = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, {
      expiresIn: "1h",
    });
    return NextResponse.json({ token });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to sign JWT", details: error.message },
      { status: 500 }
    );
  }
}
