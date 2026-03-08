"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Hash, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

export function RightSidebar() {
    const suggestedCreators = [
        { name: "Sarah Art", role: "Illustrator", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
        { name: "Mike 3D", role: "3D Modeler", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
        { name: "Elena UI", role: "Product Designer", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
    ];

    const trendingTags = ["#Cyberpunk", "#Glassmorphism", "#Blender3D", "#ReactJS", "#AbstractArt"];

    return (
        <aside className="hidden xl:block w-80 fixed right-0 top-16 bottom-0 p-6 overflow-y-auto border-l border-white/5 bg-black/50 backdrop-blur-sm z-40">
            <div className="space-y-8">

                {/* Suggested Creators */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-primary" />
                            Suggested
                        </h3>
                        <Link href="/explore" className="text-xs text-primary hover:text-white transition-colors">View All</Link>
                    </div>

                    <div className="space-y-4">
                        {suggestedCreators.map((creator, i) => (
                            <div key={i} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
                                        <img src={creator.img} alt={creator.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white group-hover:text-primary transition-colors">{creator.name}</p>
                                        <p className="text-xs text-gray-500">{creator.role}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full hover:bg-primary/20 hover:text-primary">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Trending Tags */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-secondary" />
                            Trending
                        </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {trendingTags.map((tag, i) => (
                            <span
                                key={i}
                                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-xs text-gray-300 hover:border-primary/50 hover:text-primary hover:bg-primary/5 cursor-pointer transition-all"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Recommended Assets */}
                <div className="glass rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-50" />
                    <div className="relative z-10">
                        <h3 className="font-bold text-white mb-2">Premium Assets</h3>
                        <p className="text-xs text-gray-400 mb-4">Upgrade your workflow with curated 3D models and UI kits.</p>
                        <Link href="/marketplace">
                            <Button variant="neon" size="sm" className="w-full text-xs h-8">
                                Browse Marketplace
                            </Button>
                        </Link>
                    </div>
                </div>

            </div>
        </aside>
    );
}
