import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";
import redis from "@/app/api/lib/redis";

export async function GET() {
  const cached = await redis.get("posts:portfolio");
  if (cached) return NextResponse.json(JSON.parse(cached));

  const db = await getDb();
  const posts = await db.collection("posts").find({ aba: "portfolio", fixed: true }, { projection: { title: 1, subtitle: 1, aba: 1, imageCapa: 1, isUsedTecnology: 1, tecnology: 1, slug: 1 } }).sort({ updatedAt: -1 }).toArray();

  await redis.set("posts:portfolio", JSON.stringify(posts), "EX", 30); // cache 30s
  return NextResponse.json(posts);
}