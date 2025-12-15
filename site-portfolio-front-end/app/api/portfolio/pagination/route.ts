

export async function GET( req: Request ) {
    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 6);

    const response = await fetch(
        `http://localhost:4000/api/posts/portfolio/pagination?page=${page}&limit=${limit}`,
        { cache: "no-store" }
    );

    if (!response.ok) {
        return new Response("Not found", { status: 404 });
    }

    const data = await response.json();

    return Response.json(data);

}