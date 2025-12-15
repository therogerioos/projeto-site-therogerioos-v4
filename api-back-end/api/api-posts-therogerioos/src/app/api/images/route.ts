// /api/app/api/images/route.ts
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const uploads = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploads)) return NextResponse.json([]);

  const files = fs.readdirSync(uploads).map((name) => ({
    name,
    url: `/uploads/${name}`
  }));
  return NextResponse.json(files);
}
