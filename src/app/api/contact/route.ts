// src/app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Missing fields" },
      { status: 400 }
    );
  }

  // For now, just log to server. Later: connect to email or database.
  console.log("New portfolio contact:", { name, email, message });

  return NextResponse.json({ ok: true });
}