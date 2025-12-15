"use client";

import { usePortfolio } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";
import SafeImage from "@/components/tools/SafeImage";
import LoadingScreen from "@/components/ui/loading";
import NotFoundScreen from "@/components/ui/nao-encontrado";



export function Section3ProjetosResumo() {

    const { data: projects, isLoading, error } = usePortfolio();

    if (isLoading) return <LoadingScreen/>;
    if (error) return <NotFoundScreen/>;

    return (
        <section className="py-20 px-4 bg-(--tema)">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
                    Meus melhores projetos:
                </h2>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {projects?.map((project, index) => (
                        <Card key={index} className="group overflow-hidden transition delay-150 duration-1000 ease-in hover:-translate-y-1 hover:scale-102 hover:duration-1000 shadow-2xl border-(--cor-header) bg-(--cor-header) mx-10 md:mx-4 lg:mx-10 xl:mx-0" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index * 100}ms`}>
                            <div className="relative h-48 overflow-hidden -mt-6">
                                <SafeImage src={project.imageCapa} alt={project.title} fill className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" quality={75} sizes="(max-width: 768px) 100vw, 50vw"/>
                                <div className="absolute inset-0 bg-linear-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <CardHeader>
                                <CardTitle className="text-(--cor-texto) group-hover:text-gray-200 transition-colors text-2xl">{project.title}</CardTitle>
                                <CardDescription className="text-gray-400 h-10 pb-2 border-b border-gray-800">{project.subtitle}</CardDescription>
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
                        <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-linear-to-br from-primary/10 to-accent/10 border-primary/20 flex items-center justify-center cursor-pointer mx-10 md:mx-4 lg:mx-10 xl:mx-0" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100">
                            <Link href="/portfolio">
                            <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                                
                                <Code2 className="w-16 h-16 text-primary mb-4 group-hover:scale-110 transition-transform" />
                                <p className="text-xl font-semibold text-foreground mb-2 group-hover:scale-110 transition-transform">
                                Ver todos os projetos
                                </p>
                                <ArrowRight className="w-8 h-8 mt-4 text-primary group-hover:translate-x-2 transition-transform" />
                            </CardContent>
                            </Link>
                        </Card>
                </div>               
            </div>
        </section>
    )
}