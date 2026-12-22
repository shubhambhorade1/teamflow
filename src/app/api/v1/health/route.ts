import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "TeamFlow API is running",
    version: "1.0.0",
  });
}
