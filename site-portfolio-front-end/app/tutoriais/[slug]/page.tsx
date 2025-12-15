import TutoriaisClient from "./TutoriaisClient";

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  return <TutoriaisClient slug={slug} />;
}

