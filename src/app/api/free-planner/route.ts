import { NextResponse } from "next/server";

type LeadPayload = {
  email?: string;
};

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as LeadPayload;
  const email = body.email?.trim();

  if (!email) {
    return NextResponse.json(
      { ok: false, error: "Email is required." },
      { status: 400 },
    );
  }

  // Configure this in your environment (local .env.local and Vercel).
  // Example: https://script.google.com/macros/s/XXXX/exec
  const appsScriptUrl = process.env.GOOGLE_SHEETS_APPS_SCRIPT_URL;

  if (!appsScriptUrl) {
    return NextResponse.json(
      { ok: false, error: "Missing GOOGLE_SHEETS_APPS_SCRIPT_URL." },
      { status: 500 },
    );
  }

  // Send data to Google Apps Script so it can append the email to your Google Sheet.
  // The Apps Script should read e.parameter.email (x-www-form-urlencoded).
  const form = new URLSearchParams({ email });

  const upstreamRes = await fetch(appsScriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
    body: form.toString(),
  }).catch(() => null);

  if (!upstreamRes || !upstreamRes.ok) {
    return NextResponse.json(
      { ok: false, error: "Failed to record your email." },
      { status: 502 },
    );
  }

  // Public download link for the planner (export of your Google Sheet).
  const downloadUrl = process.env.NEXT_PUBLIC_FREE_PLANNER_DOWNLOAD_URL;

  return NextResponse.json({ ok: true, downloadUrl: downloadUrl ?? null });
}

