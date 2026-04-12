"use client";

import { Navbar } from "@/components/layout/navbar";
import { LeftSidebar } from "@/components/layout/sidebar-left";
import { RightSidebar } from "@/components/layout/sidebar-right";
import { PostCard } from "@/components/features/feed/post-card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Sparkles, Flame, Clock, Trophy } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ExploreClientProps {
    user?: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
    } | null;
    initialPosts?: any[];
}

export function ExploreClient({ user, initialPosts }: ExploreClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState("All");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsSearchFocused(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filters = [
        { name: "All", icon: null },
        { name: "Trending", icon: Flame },
        { name: "Newest", icon: Clock },
        { name: "Curated", icon: Sparkles },
        { name: "Top Rated", icon: Trophy },
    ];

    const filteredPosts = useMemo(() => {
        const posts = initialPosts || [];
        return posts.filter(post => {
            const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            // Mock filter logic (in real app, this would query backend)
            const matchesFilter = activeFilter === "All" ? true :
                activeFilter === "Trending" ? post.stats.likes > 1000 :
                    activeFilter === "Newest" ? true : // Assuming sorted by default
                        activeFilter === "Curated" ? parseInt(post.id) % 2 === 0 : // Arbitrary
                            activeFilter === "Top Rated" ? post.stats.likes > 2000 : true;

            return matchesSearch && matchesFilter;
        });
    }, [searchQuery, activeFilter, initialPosts]);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar user={user} />

            <div className="pt-24 px-4 md:px-8 max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8">
                {/* Left Sidebar */}
                <div className="hidden lg:block w-[280px] shrink-0">
                    <div className="sticky top-24">
                        <LeftSidebar user={user} />
                    </div>
                </div>

                {/* Center Content */}
                <div className="flex-1 min-w-0">
                    {/* Header & Search */}
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-4">
                                Explore
                            </h1>
                            <p className="text-gray-400 max-w-md">
                                Discover the latest works from top creators in the Exposia community.
                            </p>
                        </div>

                        <div className="w-full md:w-auto flex flex-col gap-4">
                            <div ref={searchRef} className="relative group w-full md:w-80 z-50">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-30 group-hover:opacity-75 transition duration-500" />
                                <div className="relative flex items-center bg-black rounded-lg border border-white/10 px-4 py-2.5">
                                    <Search className="w-5 h-5 text-gray-400 mr-3" />
                                    <input
                                        type="text"
                                        placeholder="Search tags, titles..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onFocus={() => setIsSearchFocused(true)}
                                        className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-600 w-full"
                                    />
                                </div>

                                {/* Live Suggestions Dropdown */}
                                <AnimatePresence>
                                    {isSearchFocused && searchQuery.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute top-full left-0 right-0 mt-2 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                                        >
                                            <div className="p-2">
                                                {filteredPosts.slice(0, 3).map(post => (
                                                    <div key={post.id} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors">
                                                        <div className="w-10 h-10 rounded-md overflow-hidden bg-black shrink-0">
                                                            <img src={post.content.src} alt="" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm text-white font-medium truncate">{post.title}</p>
                                                            <p className="text-xs text-gray-500 truncate">by {post.creator.name}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                                {filteredPosts.length === 0 && (
                                                    <div className="p-4 text-center text-sm text-gray-500">
                                                        No matches found for "{searchQuery}"
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-10">
                    {filters.map((filter) => (
                        <button
                            key={filter.name}
                            onClick={() => setActiveFilter(filter.name)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeFilter === filter.name
                                ? "bg-primary/10 border-primary text-primary shadow-[0_0_10px_rgba(0,240,255,0.3)]"
                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {filter.icon && <filter.icon className="w-4 h-4" />}
                            {filter.name}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 pb-20">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post) => (
                            <div key={post.id} className="break-inside-avoid">
                                <PostCard post={post} />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            <p>No results found for "{searchQuery}"</p>
                        </div>
                    )}
                </div>
                </div>

                {/* Right Sidebar */}
                <div className="hidden lg:block w-[320px] shrink-0">
                    <div className="sticky top-24">
                        <RightSidebar />
                    </div>
                </div>
            </div>
        </main>
    );
}
