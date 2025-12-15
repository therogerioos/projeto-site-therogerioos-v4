import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";
import redis from "@/app/api/lib/redis";

export async function GET() {
  const cached = await redis.get("posts:curriculo");
  if (cached) return NextResponse.json(JSON.parse(cached));

  const db = await getDb();
  const posts = await db.collection("posts").find({ aba: "curriculo" }).sort({ updatedAt: -1 }).toArray();

  await redis.set("posts:curriculo", JSON.stringify(posts), "EX", 30); // cache 30s
  return NextResponse.json(posts);
}