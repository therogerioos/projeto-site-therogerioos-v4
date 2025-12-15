import { NextResponse } from "next/server";
import { getDb } from "../../../lib/mongo";


export async function GET( req: Request, context: { params: Promise<{ slug: string}>}) {

    try {

        const { slug } = await context.params;
        const db = await getDb();

        const post = await db.collection("posts").findOne({slug});

        if (!post) {
            return NextResponse.json({ error: "Post não encontrado"} , {status: 404});
        }

        return NextResponse.json(post);

    } catch (err) {
        console.log("❌ ERRO:", err);

        return NextResponse.json({error: "Caminho inválido ou conteúdo não encontrado:" + err}, {status: 500});
    }

}