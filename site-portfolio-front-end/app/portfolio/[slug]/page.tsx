import ProjetoClient from "./ProjetoClient";

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = await params;

  return <ProjetoClient slug={slug} />;
}