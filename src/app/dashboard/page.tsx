import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Heart, DollarSign, TrendingUp, Upload, ArrowRight, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);
    const userId = payload?.userId as string;

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { firstName: true }
    });

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
                    <p className="text-gray-400">Welcome back, {user?.firstName || "Creator"}. Here's what's happening with your portfolio.</p>
                </div>
                <div className="flex gap-3">
                    <Link href={`/profile/${userId}`}>
                        <Button variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white">
                            View Portfolio
                        </Button>
                    </Link>
                    <Link href="/upload">
                        <Button variant="neon" className="shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                            <Upload className="w-4 h-4 mr-2" /> Upload New
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Stats Grid - Keeping placeholders but better values */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Views"
                    value="0"
                    change="0%"
                    isPositive={true}
                    icon={Eye}
                    color="text-blue-400"
                />
                <StatsCard
                    title="Total Likes"
                    value="0"
                    change="0%"
                    isPositive={true}
                    icon={Heart}
                    color="text-pink-500"
                />
                <StatsCard
                    title="Revenue"
                    value="$0"
                    change="0%"
                    isPositive={true}
                    icon={DollarSign}
                    color="text-green-400"
                />
                <StatsCard
                    title="Engagement"
                    value="0%"
                    change="0%"
                    isPositive={false}
                    icon={TrendingUp}
                    color="text-purple-500"
                />
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <Card className="lg:col-span-2 bg-white/5 border-white/10">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">View All</Button>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center py-20 text-gray-500">
                            No recent activity found.
                        </div>
                    </CardContent>
                </Card>

                {/* Popular Projects */}
                <Card className="bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold">Top Projects</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center py-20 text-gray-500">
                            No projects uploaded yet.
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
