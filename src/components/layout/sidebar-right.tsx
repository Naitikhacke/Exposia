import { Button } from "@/components/ui/button";
import { ArrowRight, Hash, Sparkles, TrendingUp, Activity, Flame } from "lucide-react";
import Link from "next/link";

interface RightSidebarProps {
    activity?: {
        newProjects: number;
        newCreators: number;
    };
    trendingProjects?: any[];
    trendingTags?: string[];
}

export function RightSidebar({ activity, trendingProjects, trendingTags }: RightSidebarProps) {
    const projects = trendingProjects || [];
    const tags = trendingTags || [];

    return (
        <aside className="w-full h-full pb-10">
            <div className="space-y-6">

                {/* Trending Projects Panel */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                            <Flame className="w-4 h-4 text-orange-500" />
                            Trending Projects
                        </h3>
                        <Link href="/explore?filter=trending" className="text-[11px] text-primary hover:text-white transition-colors">See All</Link>
                    </div>

                    <div className="space-y-3">
                        {projects.length > 0 ? (
                            projects.map((project, i) => (
                                <Link href={`/project/${project.id}`} key={i} className="flex items-center gap-3 group">
                                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-border group-hover:border-primary/50 transition-colors shrink-0">
                                        <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors truncate">{project.title}</p>
                                        <p className="text-[11px] text-gray-500 truncate">{project.creator}</p>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <p className="text-xs text-gray-500 italic">No trending projects yet.</p>
                        )}
                    </div>
                </div>

                {/* Trending Tags */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                            <Hash className="w-4 h-4 text-secondary" />
                            Trending Tags
                        </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {tags.length > 0 ? (
                            tags.map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:border-primary hover:text-primary hover:bg-primary/10 hover:-translate-y-0.5 cursor-pointer transition-all duration-200 shadow-sm"
                                >
                                    {tag}
                                </span>
                            ))
                        ) : (
                            <p className="text-xs text-gray-500 italic">No trending tags yet.</p>
                        )}
                    </div>
                </div>

                {/* Platform Activity Panel */}
                <div className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                            <Activity className="w-4 h-4 text-green-400" />
                            Platform Activity
                        </h3>
                    </div>
                    
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0 animate-pulse" />
                            <div>
                                <p className="text-sm text-gray-300">{activity?.newProjects || 0} new projects uploaded today</p>
                                <p className="text-[10px] text-gray-500 mt-0.5">Updated just now</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-secondary mt-1.5 shrink-0" />
                            <div>
                                <p className="text-sm text-gray-300">{activity?.newCreators || 0} new creators joined</p>
                                <p className="text-[10px] text-gray-500 mt-0.5">Updated just now</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </aside>
    );
}
