import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminSessionValue,
  getExpectedAdminPassword,
  isAdminAuthenticated,
} from "@/app/lib/admin-auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return Response.json({ authenticated });
}

export async function POST(request: NextRequest) {
  try {
    if (!getExpectedAdminPassword()) {
      return Response.json(
        { error: "Atelier admin password not configured." },
        { status: 500 }
      );
    }
    const { password } = (await request.json()) as { password?: string };
    if (!password || password !== getExpectedAdminPassword()) {
      return Response.json(
        { error: "Invalid atelier admin password." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, getAdminSessionValue(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
