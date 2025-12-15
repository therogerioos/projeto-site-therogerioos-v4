
export async function GET( req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;

  const response = await fetch(
    `http://localhost:4000/api/posts/slug/${slug}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    return new Response("Not found", { status: 404 });
  }

  const data = await response.json();

  return Response.json(data);
}
