"use client";

import { motion } from "framer-motion";
import { Grid, List, Box, Info } from "lucide-react";
import { useState } from "react";
import { PostCard } from "@/components/features/feed/post-card";

import { ProductCard } from "@/components/features/marketplace/product-card";

export function ProfileTabs({ posts, items = [] }: { posts: any[], items?: any[] }) {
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
                        {posts.length > 0 ? (
                            posts.map(post => (
                                <PostCard key={post.id} post={post} />
                            ))
                        ) : (
                            <div className="text-center py-20 text-gray-500">
                                <List className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No posts yet.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "portfolio" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.length > 0 ? (
                            posts.map((post) => (
                                <div key={post.id} className="aspect-square rounded-xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer relative">
                                    <img 
                                        src={post.content.src} 
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="text-white font-bold">{post.title}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 text-gray-500">
                                <Grid className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No projects in portfolio.</p>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "assets" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {items.length > 0 ? (
                            items.map((item) => (
                                <ProductCard 
                                    key={item.id} 
                                    product={{
                                        id: item.id,
                                        title: item.title,
                                        creator: item.creator.name,
                                        price: item.price,
                                        rating: item.averageRating,
                                        totalRatingsCount: item.totalRatingsCount,
                                        image: item.previewUrl,
                                        category: item.category,
                                        isPurchased: true // Creator always has access
                                    }} 
                                />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 text-gray-500">
                                <Box className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No assets listed yet.</p>
                            </div>
                        )}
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
