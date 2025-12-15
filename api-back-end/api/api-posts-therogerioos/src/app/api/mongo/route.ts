import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";

export async function GET() {
  try {
    const db = await getDb();
    const collections = await db.listCollections().toArray();

    return NextResponse.json({
      ok: true,
      collections,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Erro desconhecido";

    return NextResponse.json({ ok: false, error: message });
  }
}

