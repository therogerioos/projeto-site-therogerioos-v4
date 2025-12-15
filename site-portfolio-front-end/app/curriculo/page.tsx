"use client";

import { renderBlocks } from "@/components/tools/RenderBlock";
import LoadingScreen from "@/components/ui/loading";
import NotFoundScreen from "@/components/ui/nao-encontrado";
import { useCurriculoPage } from "@/lib/api";
import { notFound } from "next/navigation";
import "../posts.css";

export default function CurriculoPage() {
  const { data: projeto, isLoading, error } = useCurriculoPage();

  if (isLoading) return <LoadingScreen/>;
  if (error) return <NotFoundScreen/>;
  if (!projeto) return notFound();

  return (
    <section className="container mx-auto max-w-4xl py-10 px-10 mt-15 lg:mt-0">
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" className="post-container">{renderBlocks(projeto[0])}</div>
    </section>
  );
}
