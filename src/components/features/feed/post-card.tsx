"use client";

import { Button } from "@/components/ui/button";
import { Heart, Bookmark, Share2, MoreHorizontal, Maximize2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ThreeDViewer } from "./three-d-viewer";


interface PostCardProps {
    post: {
        id: string; // Changed to string for UUID
        creator: {
            id: string;
            name: string;
            role: string;
            avatar: string;
        };
        content: {
            type: "image" | "video" | "3d_model" | "3d_asset";
            src: string;
            aspectRatio: string;
        };
        title: string;
        description: string;
        tags: string[];
        stats: {
            likes: number;
        };
        isLiked?: boolean;
    };
}

import { toggleLike } from "@/actions/projects";

export function PostCard({ post }: PostCardProps) {
    const [isLiked, setIsLiked] = useState(post.isLiked || false);
    const [isSaved, setIsSaved] = useState(false);
    const [likesCount, setLikesCount] = useState(post.stats.likes);

    const handleLike = async () => {
        // Optimistic UI
        const newIsLiked = !isLiked;
        const newLikesCount = newIsLiked ? likesCount + 1 : likesCount - 1;
        
        setIsLiked(newIsLiked);
        setLikesCount(newLikesCount);

        try {
            const result = await toggleLike(post.id);
            if (result.error) {
                // Revert on error
                setIsLiked(!newIsLiked);
                setLikesCount(likesCount);
                console.error(result.error);
            }
        } catch (error) {
            setIsLiked(!newIsLiked);
            setLikesCount(likesCount);
            console.error("Failed to like post:", error);
        }
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-[14px] sm:rounded-[16px] border border-border overflow-hidden mb-8 group shadow-sm flex flex-col hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-border/80 transition-all duration-200"
        >
            {/* Header */}
            <div className="p-4 sm:p-5 flex items-center justify-between order-2">
                <div className="flex items-center gap-3">
                    <Link href={`/profile/${post.creator.id}`}>
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors">
                            <img src={post.creator.avatar} alt={post.creator.name} className="w-full h-full object-cover" />
                        </div>
                    </Link>
                    <div>
                        <Link href={`/profile/${post.creator.id}`} className="flex items-center gap-1.5 mb-0.5 group/name">
                            <h4 className="font-bold text-foreground text-sm group-hover/name:text-primary cursor-pointer transition-colors leading-tight">{post.creator.name}</h4>
                            {post.stats.likes > 1000 && (
                                <span className="bg-primary/20 text-primary px-1 rounded text-[9px] font-bold tracking-wider uppercase">Pro</span>
                            )}
                        </Link>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] sm:text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full border border-border/50">
                                {post.creator.role}
                            </span>
                        </div>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:scale-105 active:scale-95 transition-all duration-200">
                    <MoreHorizontal className="w-5 h-5" />
                </Button>
            </div>

            {/* Media Content - Edge to Edge */}
            <div className="relative w-full bg-black/50 overflow-hidden order-1 border-b border-border">

                {/* 3D Content - Special Handling */}
                {(post.content.type === '3d_model' || post.content.type === '3d_asset') ? (
                    <div className="w-full aspect-[4/3] sm:aspect-video relative z-20">
                        <ThreeDViewer src={post.content.src} autoRotate={true} />
                    </div>
                ) : (
                    /* Standard 2D Content */
                    <div className="relative w-full aspect-[4/3] sm:aspect-video overflow-hidden">
                        {post.content.type === 'video' ? (
                            <video
                                src={post.content.src}
                                controls
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <img
                                src={post.content.src}
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                            />
                        )}

                        {/* Overlay Actions for 2D Media */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                            <Link href={`/exhibition/${post.id}`} className="pointer-events-auto">
                                <Button variant="secondary" size="icon" className="rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 text-white hover:scale-105 active:scale-95 transition-all duration-200">
                                    <Maximize2 className="w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Details */}
            <div className="px-5 pb-3 order-3 pt-4">
                <h3 className="font-bold text-lg text-foreground mb-1.5 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2 leading-relaxed">{post.description}</p>
                {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="text-[10px] font-medium text-gray-400 bg-white/5 border border-white/5 hover:border-primary/30 hover:text-primary px-2 py-1 rounded-md transition-colors cursor-pointer">
                                {tag.startsWith('#') ? tag : `#${tag}`}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Interaction Bar */}
            <div className="px-5 py-3 flex items-center justify-between border-t border-border/50 order-4 bg-secondary/30">
                <div className="flex items-center gap-5">
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:scale-[1.05] active:scale-95 ${isLiked ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}
                    >
                        <Heart className={`w-5 h-5 transition-transform ${isLiked ? "fill-current scale-110" : ""}`} />
                        <span>{likesCount}</span>
                    </button>

                    <button className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:scale-[1.05] active:scale-95 transition-all duration-200">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsSaved(!isSaved)}
                        className={`text-muted-foreground hover:text-foreground hover:scale-[1.05] active:scale-95 transition-all duration-200 ${isSaved ? "text-foreground fill-foreground" : ""}`}
                    >
                        <Bookmark className={`w-5 h-5 transition-transform ${isSaved ? "fill-current scale-110" : ""}`} />
                    </button>
                </div>
            </div>
        </motion.article>
    );
}
