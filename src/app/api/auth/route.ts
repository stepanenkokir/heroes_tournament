import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/auth/session";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { action?: string };
  if (body.action !== "logout") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true, user: null });
  clearSessionCookie(response);
  return response;
}
