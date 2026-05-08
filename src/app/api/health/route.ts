import { NextResponse } from "next/server";

export const runtime = "edge";
export const revalidate = 0;

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "bapana",
    time: new Date().toISOString(),
  });
}
