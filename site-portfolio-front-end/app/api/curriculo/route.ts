import { Project } from "@/components/types/project";

export async function GET() {
    const res = await fetch("http://localhost:4000/api/posts/curriculo", {
        cache: "no-store",
    });
    const data: Project[] = await res.json();
    
    return Response.json(data);
}