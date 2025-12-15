
import { RedesSociais } from "@/components/linkRedesSociais/redesSociais";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, FileText, User, Share2 } from "lucide-react";
import Link from "next/link";



export function Section4Mais() {
    
    const navigationCards = [
        {
        icon: BookOpen,
        title: "Tutoriais",
        description: "Artigos e guias sobre desenvolvimento web.",
        link: "/tutoriais",
        color: "from-blue-500 to-cyan-500"
        },
        {
        icon: FileText,
        title: "Currículo",
        description: "Um panorama completo da minha carreira e qualificações.",
        link: "/curriculo",
        color: "from-purple-500 to-pink-500"
        },
        {
        icon: User,
        title: "Sobre mim",
        description: "Conheça mais sobre minha trajetória e um pouco sobre mim.",
        link: "/sobre",
        color: "from-orange-500 to-red-500"
        }
    ];

    return(
        <section className="py-20 px-4">
            <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-(--texto)" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
                Explore mais
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                {navigationCards.map((card, index) => {
                const Icon = card.icon;
                return (
                    <Card 
                    key={card.title}
                    className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden border-(--cor-header) bg-(--cor-header) mx-10 md:mx-4 lg:mx-10 xl:mx-0" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay={`${index * 100}ms`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    >
                    <div className={`h-2 -mt-6 bg-linear-to-r ${card.color}`}></div>
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 p-3 bg-secondary rounded-full w-fit group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-(--cor-texto) group-hover:text-gray-200 transition-colors text-2xl">
                        {card.title}
                        </CardTitle>
                        <CardDescription className="text-gray-400">
                        {card.description}
                        </CardDescription>
                    </CardHeader>
                    <Link href={card.link}>
                    <CardContent>
                        <Button 
                        variant="ghost" 
                        className="w-full bg-white cursor-pointer group-hover:bg-gray-400 group-hover:text-primary-foreground group-hover:border-primary transition-all active:scale-95 active:bg-gray-400 active:text-primary-foreground"
                        >
                        Acessar
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </CardContent>
                    </Link>
                    </Card>
                );
                })}
                <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden border-(--cor-header) bg-(--cor-header) mx-10 md:mx-4 lg:mx-10 xl:mx-0" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100">
                    <div className={`h-2 -mt-6 bg-linear-to-r from-green-500 to-emerald-500`}></div>
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 p-3 bg-secondary rounded-full w-fit group-hover:scale-110 transition-transform">
                            <Share2 className="w-8 h-8 text-primary" />
                        </div>
                        <CardTitle className="text-(--cor-texto) group-hover:text-gray-200 transition-colors text-2xl">
                        Redes Sociais
                        </CardTitle>
                        <CardDescription className="text-gray-400">
                        Acesse nossas redes sociais e interaja conosco.
                        </CardDescription>
                    </CardHeader>
                    <CardContent data-aos="fade-up" data-aos-duration="1000">
                        <RedesSociais />
                    </CardContent>
                </Card>
            </div>
            </div>
        </section>
    )
}