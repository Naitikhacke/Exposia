"use client";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Heart, DollarSign, TrendingUp, Upload, ArrowRight, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
                    <p className="text-gray-400">Welcome back, Alex. Here's what's happening with your portfolio.</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/profile">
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

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Views"
                    value="124.5K"
                    change="12%"
                    isPositive={true}
                    icon={Eye}
                    color="text-blue-400"
                />
                <StatsCard
                    title="Total Likes"
                    value="8,942"
                    change="5.4%"
                    isPositive={true}
                    icon={Heart}
                    color="text-pink-500"
                />
                <StatsCard
                    title="Revenue"
                    value="$3,240"
                    change="18.2%"
                    isPositive={true}
                    icon={DollarSign}
                    color="text-green-400"
                />
                <StatsCard
                    title="Engagement"
                    value="24%"
                    change="-2.1%"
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
                        <div className="space-y-6">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                                            <Heart className="w-5 h-5 text-pink-500" />
                                        </div>
                                        <div>
                                            <p className="text-white font-medium group-hover:text-primary transition-colors">New like on "Cyberpunk City"</p>
                                            <p className="text-xs text-gray-500">2 minutes ago • by @sarah_design</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-white">
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Popular Projects */}
                <Card className="bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold">Top Projects</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-16 h-12 rounded-md bg-gray-800 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-white font-medium truncate group-hover:text-primary transition-colors">Neon Genesis Interface</p>
                                        <p className="text-xs text-gray-500">12.4k views</p>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-white">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}

                            <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white mt-4">
                                Manage Projects
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
