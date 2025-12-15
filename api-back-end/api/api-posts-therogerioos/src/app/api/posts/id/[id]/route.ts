import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";
import { ObjectId } from "mongodb";
import redis from "@/app/api/lib/redis";
import { generateUniqueSlug } from "@/app/api/lib/slug";

export async function GET( req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const db = await getDb();

    const post = await db.collection("posts").findOne({ _id: new ObjectId(id) });

    if (!post)
      return NextResponse.json({ error: "Post não encontrado" }, { status: 404 });

    return NextResponse.json(post);
  } catch (err) {
    console.log("❌ ERRO:", err);

    return NextResponse.json(
      { error: "ID inválido ou erro interno: " + err },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const data = await req.json();
  const db = await getDb();

  if (!data.slug && data.title) {
    data.slug = await generateUniqueSlug(data.title, db, data.id);
  }

  delete data.createdAt;

  data.updatedAt = new Date();

  const res = await db
    .collection("posts")
    .updateOne({ _id: new ObjectId(id) }, { $set: data });

  // invalidar cache
  await redis.del("posts:resumo");
  return NextResponse.json({ matchedCount: res.matchedCount, modifiedCount: res.modifiedCount });
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const db = await getDb();

  const res = await db.collection("posts").deleteOne({ _id: new ObjectId(id) });

  // invalidar cache
  await redis.del("posts:resumo");
  return NextResponse.json({ deletedCount: res.deletedCount });
}
