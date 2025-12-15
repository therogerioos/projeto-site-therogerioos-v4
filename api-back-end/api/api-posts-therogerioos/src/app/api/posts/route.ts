// /api/app/api/posts/route.ts
import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";
import redis from "@/app/api/lib/redis";
import { generateUniqueSlug } from "../lib/slug";

export async function GET() {
  const cached = await redis.get("posts:resumo");
  if (cached) return NextResponse.json(JSON.parse(cached));

  const db = await getDb();
  const posts = await db.collection("posts").find({}, { projection: { title: 1, subtitle: 1, aba: 1, imageCapa: 1, isUsedTecnology: 1, tecnology: 1, slug: 1 } }).sort({ updatedAt: -1 }).toArray();

  await redis.set("posts:resumo", JSON.stringify(posts), "EX", 30); // cache 30s
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const data = await req.json();
  const db = await getDb();
  const slug = await generateUniqueSlug(data.title, db, data.id);

  const res = await db.collection("posts").insertOne({ ...data, slug, createdAt: new Date(), updatedAt: new Date() });

  await redis.del("posts:resumo");
  return NextResponse.json({ insertedId: res.insertedId });
}
