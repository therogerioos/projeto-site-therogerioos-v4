
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface CardHorizontalProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  className?: string;
}

export function CardHorizontal({title, value, icon, description, trend, trendValue, className}: CardHorizontalProps) {

    return (
        <Card className={cn("overflow-hidden transition-all duration-200 hover:shadow-md", className)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                {icon}
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {description && (
                <p className="text-xs text-muted-foreground mt-1">
                    {description}
                </p>
                )}
                {trend && trendValue && (
                <div className="mt-2 flex items-center text-xs">
                    <span
                    className={cn(
                        "flex items-center mr-1",
                        trend === "up" && "text-green-500",
                        trend === "down" && "text-red-500",
                        trend === "neutral" && "text-gray-500"
                    )}
                    >
                    {trend === "up" && "↑"}
                    {trend === "down" && "↓"}
                    {trend === "neutral" && "→"}
                    </span>
                    <span
                    className={cn(
                        "font-medium",
                        trend === "up" && "text-green-500",
                        trend === "down" && "text-red-500",
                        trend === "neutral" && "text-gray-500"
                    )}
                    >
                    {trendValue}
                    </span>
                </div>
                )}
            </CardContent>
        </Card>
    )
}