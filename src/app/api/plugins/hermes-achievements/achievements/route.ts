import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const dashboardUrl = req.nextUrl.searchParams.get("url");
  if (!dashboardUrl) {
    return NextResponse.json({ error: "missing url param" }, { status: 400 });
  }

  // Forward token from client
  const token = req.headers.get("x-hermes-session-token") || "";
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const res = await fetch(
      `${dashboardUrl}/api/plugins/hermes-achievements/achievements`,
      { headers, signal: AbortSignal.timeout(8000) }
    );
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
