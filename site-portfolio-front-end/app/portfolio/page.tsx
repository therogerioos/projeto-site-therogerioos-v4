"use client";

import Link from "next/link";
import { useState } from "react";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SafeImage from "@/components/tools/SafeImage";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import LoadingScreen from "@/components/ui/loading";
import NotFoundScreen from "@/components/ui/nao-encontrado";
import { useProjectPagination } from "@/lib/api";

export default function PortfolioPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 6;

  const { data, isLoading, error } = useProjectPagination(currentPage, limit);

  if (isLoading) return <LoadingScreen/>;
  if (error) return <NotFoundScreen/>;

  const posts = data?.posts;
  const totalPages = data?.pagination.totalPages;

  return (
        <section className="py-10 px-4 bg-(--tema) mt-15 lg:mt-0">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
                    Meus projetos:
                </h2>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {posts?.map((project, index) => (
                        <Card key={index} className="group overflow-hidden transition delay-150 duration-1000 ease-in hover:-translate-y-1 hover:scale-101 hover:duration-1000 shadow-2xl border-(--cor-header) bg-(--cor-header) mx-10 md:mx-4 lg:mx-10 xl:mx-0" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index * 100}ms`}>
                            <div className="relative h-48 overflow-hidden -mt-6">
                                <SafeImage src={project.imageCapa} alt={project.title} fill className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" quality={75} sizes="(max-width: 768px) 100vw, 50vw"/>
                                <div className="absolute inset-0 bg-linear-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <CardHeader>
                                <CardTitle className="text-(--cor-texto) group-hover:text-gray-200 transition-colors text-2xl">{project.title}</CardTitle>
                                <CardDescription className="text-gray-400 h-10">{project.subtitle}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tecnology.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-(--tema) text-(--cor-texto) text-sm rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <Button variant="outline" className="w-full cursor-pointer group-hover:bg-gray-400 group-hover:text-primary-foreground group-hover:border-primary transition-all active:scale-95 active:bg-gray-400 active:text-primary-foreground">
                                    <Link
                                        key={project.slug}
                                        href={`/portfolio/${project.slug}`}
                                    >
                                        <div className="flex justify-center mt-1 gap-2">
                                            <div className="text-base">Ver Detalhes</div>
                                            <div>
                                                <ExternalLink className="h-6 w-6" />
                                            </div>
                                        </div>
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="mt-10 cursor-pointer">
                  <Pagination>
                      <PaginationContent>
                      <PaginationItem>
                          <PaginationPrevious
                          onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
                          />
                      </PaginationItem>

                      {/* NÚMEROS */}
                      {Array.from({ length: totalPages || 1 }, (_, i) => i + 1).map((num) => (
                          <PaginationItem key={num}>
                          <PaginationLink
                              isActive={num === currentPage}
                              onClick={() => {setCurrentPage(num);
                                        window.scrollTo({
                                          top: 0,
                                          behavior: "smooth",
                                        });
                                      }}
                              className={`text-(--tema) px-3 py-1 rounded-md transition-colors ${
                                num === currentPage
                                  ? "bg-gray-100 text-(--tema)"  // ativo
                                  : "bg-white/50 hover:bg-gray-200 text-white" // inativo
                              }`}
                              
                          >
                              {num}
                          </PaginationLink>
                          </PaginationItem>
                      ))}

                      <PaginationItem>
                          <PaginationNext
                          onClick={() =>
                              currentPage < (data?.pagination?.totalPages ?? 1) && setCurrentPage(currentPage + 1)
                          }
                          className={`px-3 py-1 rounded-md transition-colors ${
                                totalPages == 1
                                  ? "bg-white/0 text-(--tema) hover:bg-white/0 select-none cursor-not-allowed"  // ativo
                                  : "bg-(--tema)" // inativo
                              }`}
                          />
                      </PaginationItem>
                      </PaginationContent>
                  </Pagination>   
                </div>
            </div>
        </section>
  );
}
