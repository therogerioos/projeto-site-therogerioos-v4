"use client";

import { renderBlocks } from "@/components/tools/RenderBlock";
import SafeImage from "@/components/tools/SafeImage";
import LoadingScreen from "@/components/ui/loading";
import NotFoundScreen from "@/components/ui/nao-encontrado";
import { useProjectPage } from "@/lib/api";
import { notFound } from "next/navigation";
import "../../posts.css";

export default function ProjetoClient({ slug }: { slug: string }) {
  const { data: projeto, isLoading, error } = useProjectPage(slug);

  if (isLoading) return <LoadingScreen/>;
  if (error) return <NotFoundScreen/>;
  if (!projeto) return notFound();

  console.log(projeto);


  return (
    <section className="container mx-auto max-w-4xl py-10 px-10 mt-15 lg:mt-0">
      <div className="relative h-48 overflow-hidden -mt-6 rounded-t-lg" data-aos="fade-down" data-aos-duration="500" data-aos-delay="100">
        <SafeImage src={projeto.imageCapa} alt={projeto.title} fill className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" quality={75} sizes="(max-width: 768px) 100vw, 50vw"/>
        <div className="absolute inset-0 bg-linear-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <h1 className="text-4xl font-bold mb-2 text-center mt-5" data-aos="fade-up" data-aos-duration="500" data-aos-delay="200">{projeto.title}</h1>
      <p className="text-xl text-gray-200 text-center" data-aos="fade-up" data-aos-duration="500" data-aos-delay="300">{projeto.subtitle}</p>
      <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="400">
        <p className="text-base text-gray-400 mt-2 mb-6 text-center">
          {projeto.updatedAt !== projeto.createdAt
            ? `Atualizado em ${new Date(projeto.updatedAt).toLocaleString("pt-BR")} por ${projeto.autor}`
            : `Criado em ${new Date(projeto.createdAt).toLocaleString("pt-BR")} por ${projeto.autor}`
          }
        </p>
      </div>
      <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="500" className="post-container">{renderBlocks(projeto)}</div>
    </section>
  );
}
