import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: LucideIcon;
    color: string;
}

export function StatsCard({ title, value, change, isPositive, icon: Icon, color }: StatsCardProps) {
    return (
        <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-sm text-gray-400 font-medium mb-1">{title}</p>
                        <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
                    </div>
                    <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors border border-white/5 ${color}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className={isPositive ? "text-green-400" : "text-red-400"}>
                        {isPositive ? "+" : ""}{change}
                    </span>
                    <span className="text-gray-500">from last month</span>
                </div>
            </CardContent>
        </Card>
    );
}
