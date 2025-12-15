import { NextResponse } from "next/server";
import redis from "@/app/api/lib/redis";

export async function GET() {
  try {
    await redis.set("teste", "ok");
    const value = await redis.get("teste");

    return NextResponse.json({ ok: true, value });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Erro desconhecido";
    return NextResponse.json({ ok: false, error: message });
  }
}
