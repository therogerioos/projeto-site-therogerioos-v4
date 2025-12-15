"use client"
import { Button } from "../ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";


interface CardPostsRecentsProps {
  title: string
  lastUpdate: string
  slug: string
  aba: string
  onEdit?: (slug: string, aba: string) => void
}


export function CardPostsRecents({title, lastUpdate, slug, aba, onEdit}: CardPostsRecentsProps) {

    return(
        <Card className="hover:shadow-md transition-all">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div className="space-y-1">
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>{lastUpdate}</CardDescription>
            </div>
            <Button 
                variant="outline" 
                size="sm" 
                className="cursor-pointer"
                onClick={() => onEdit?.(slug, aba)}>
            Editar
            </Button>
        </CardHeader>
        </Card>
    )
}