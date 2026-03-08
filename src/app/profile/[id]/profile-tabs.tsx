"use client";

import { motion } from "framer-motion";
import { Grid, List, Box, Info } from "lucide-react";
import { useState } from "react";
import { PostCard } from "@/components/features/feed/post-card";

export function ProfileTabs({ posts }: { posts: any[] }) {
    const [activeTab, setActiveTab] = useState("feed");

    const tabs = [
        { id: "feed", label: "Feed", icon: List },
        { id: "portfolio", label: "Portfolio", icon: Grid },
        { id: "assets", label: "Assets", icon: Box },
        { id: "about", label: "About", icon: Info },
    ];

    return (
        <div>
            {/* Tabs */}
            <div className="border-b border-white/10 mb-8">
                <div className="flex gap-8 overflow-x-auto pb-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 pb-3 px-1 text-sm font-medium transition-all relative ${activeTab === tab.id ? "text-primary" : "text-gray-400 hover:text-white"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
                {activeTab === "feed" && (
                    <div className="max-w-2xl">
                        {posts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}

                {activeTab === "portfolio" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="aspect-square rounded-xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer">
                                <div className="w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5 group-hover:scale-105 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "assets" && (
                    <div className="text-center py-20 text-gray-500">
                        <Box className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>No assets listed yet.</p>
                    </div>
                )}

                {activeTab === "about" && (
                    <div className="max-w-2xl glass p-8 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-4">About Me</h3>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Passionate UI/UX designer and 3D artist with over 5 years of experience creating immersive digital experiences.
                            I love exploring the intersection of functional design and artistic expression.
                        </p>

                        <h4 className="font-bold text-white mb-3">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                            {["Figma", "Blender", "React", "Three.js", "Motion Design"].map(skill => (
                                <span key={skill} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/10">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
