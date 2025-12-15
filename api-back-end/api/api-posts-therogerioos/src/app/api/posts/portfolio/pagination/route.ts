import { NextResponse } from "next/server";
import { getDb } from "@/app/api/lib/mongo";
import redis from "@/app/api/lib/redis";


export async function GET( req: Request ) {
    try {
       const { searchParams } = new URL(req.url);
        const page = Number(searchParams.get("page") || 1);
        const limit = Number(searchParams.get("limit") || 6);
        const skip = (page - 1) * limit;

        const cacheKey = `posts:portfolio:page:${page}:limit:${limit}`;

        const cached = await redis.get(cacheKey);
        if (cached) {return NextResponse.json(JSON.parse(cached));}

        const db = await getDb();
        const collection = db.collection("posts");
        const total = await collection.countDocuments({ aba: "portfolio" });

        const posts = await collection.find({ aba: "portfolio" }, { projection: { title: 1, subtitle: 1, aba: 1, imageCapa: 1, isUsedTecnology: 1, tecnology: 1, slug: 1 } }).sort({ updatedAt: -1 }).skip(skip).limit(limit).toArray();

        const totalPages = Math.ceil(total / limit);

        const response = {
            posts,
            pagination: {
            total,
            totalPages,
            currentPage: page,
            limit,
            },
        };

        await redis.set(cacheKey, JSON.stringify(response), "EX", 600);

        return NextResponse.json(response);

    } catch (err) {
        console.log("❌ ERRO:", err);

        return NextResponse.json({error: "Caminho inválido ou conteúdo não encontrado:" + err}, {status: 500});
    }
}
