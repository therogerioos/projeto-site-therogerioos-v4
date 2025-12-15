"use client"
import { CardHorizontal } from "@/components/features/card-horizontal";
import { CardPostsRecents } from "@/components/features/card-posts-recents";
import { TitleSubtitle } from "@/components/features/title-subtitle";
import { Button } from "@/components/ui/button";
import { Edit, FileCheck, FileText, Lock, Plus } from "lucide-react";
import Link from "next/link";


export default function Home() {

    const handleEdit = (slug: string, aba: string) => {
        console.log("Editar:", slug, aba)
    }

    const stats = [
        {
            title: 'Total Postado',
            value: 24,
            icon: <FileText className="h-5 w-5 text-green-700" />,
            description: 'no site',
            trend: 'up' as const,
            trendValue: '12% from last month'
        },
        {
            title: 'Publicado',
            value: 18,
            icon: <FileCheck className="h-5 w-5 text-green-700" />,
            description: 'artigo(s) para leitura',
            trend: 'up' as const,
            trendValue: '8% from last month'
        },
        {
            title: 'Rascunhos',
            value: 6,
            icon: <Edit className="h-5 w-5 text-blue-700" />,
            description: 'em desenvolvimento',
            trend: 'neutral' as const,
            trendValue: 'No change'
        },
        {
            title: 'Reservados',
            value: 6,
            icon: <Lock className="h-5 w-5 text-orange-700" />,
            description: 'em desenvolvimento',
            trend: 'neutral' as const,
            trendValue: 'No change'
        }
    ];

    const postsRecents = [
        {
            title: "Exemplo 1 - Portfolio",
            lastUpdate: "Atualizado há 10 dias",
            slug: "exemplo-1-portfolio",
            aba: "portfolio"
        },
        {
            title: "Exemplo 2 - Tutoriais",
            lastUpdate: "Atualizado há 10 dias",
            slug: "exemplo-2-tutoriais",
            aba: "tutoriais"
        },
        {
            title: "Exemplo 3 - Curriculo",
            lastUpdate: "Atualizado há 20 dias",
            slug: "curriculo",
            aba: "curriculo"
        }
    ];

    return (
        <section className="container mx-auto max-w-5xl">
            <div className="flex justify-between items-center mr-4">
            <TitleSubtitle title="Visão Geral" subtitle="Acompanhe as quantidades de postagens salvas no servidor"/>
            <Link href="/editor">
                <Button 
                    variant="outline" 
                    size="lg" 
                    className="cursor-pointer">
                <Plus className="h-5 w-5" />     
                Novo Post
                </Button>
            </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:pb-5">
                {stats.map((stat) => (
                    <CardHorizontal 
                    key={stat.title} 
                    title={stat.title} 
                    value={stat.value} 
                    icon={stat.icon} 
                    description={stat.description}
                    trend={stat.trend}
                    trendValue={stat.trendValue}
                    />
                ))}
            </div>

            <TitleSubtitle title="Postagens Recentes" subtitle="Visualize as últimas postagens salvas no servidor"/>
            
            <div className="grid gap-2 grid-cols-1 lg:mb-15">
                {postsRecents.map((post) => (
                    <CardPostsRecents
                    key={post.title}
                    title={post.title}
                    lastUpdate={post.lastUpdate}
                    slug={post.slug}
                    aba={post.aba}
                    onEdit={handleEdit}
                    />
                ))}
            </div>
        </section>
    )
}
