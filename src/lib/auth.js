import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { getCollections } from "./mongodb";

/**
 * Verifies the Bearer JWT token from the Authorization header when present.
 * Returns { decoded, errorResponse }.
 */
export function verifyJwtFromRequest(request) {
  const authHeader =
    request.headers.get("authorization") ||
    request.headers.get("Authorization") ||
    "";
  if (!authHeader.startsWith("Bearer ")) {
    return {
      decoded: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized: missing access token" },
        { status: 401 }
      ),
    };
  }

  const token = authHeader.slice(7).trim();
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret) {
    return { decoded: null, errorResponse: null };
  }

  try {
    const decoded = jwt.verify(token, secret);
    return { decoded, errorResponse: null };
  } catch {
    return {
      decoded: null,
      errorResponse: NextResponse.json(
        { error: "Unauthorized: invalid or expired token" },
        { status: 401 }
      ),
    };
  }
}

/**
 * Verifies the request has a valid JWT belonging to an Admin user.
 */
export async function verifyAdminRequest(request) {
  const { decoded, errorResponse } = verifyJwtFromRequest(request);
  if (errorResponse) return { decoded: null, errorResponse };
  if (!decoded?.email) return { decoded: null, errorResponse: null };

  const { userCollection } = await getCollections();
  const dbUser = await userCollection.findOne({ email: decoded.email });
  if (dbUser?.role !== "admin") {
    return {
      decoded: null,
      errorResponse: NextResponse.json(
        { error: "Forbidden: admin privileges required" },
        { status: 403 }
      ),
    };
  }
  return { decoded, errorResponse: null };
}
