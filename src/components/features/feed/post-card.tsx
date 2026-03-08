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
    };
}

export function PostCard({ post }: PostCardProps) {
    const [isLiked, setIsLiked] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [likesCount, setLikesCount] = useState(post.stats.likes);

    const handleLike = () => {
        if (isLiked) {
            setLikesCount(prev => prev - 1);
        } else {
            setLikesCount(prev => prev + 1);
        }
        setIsLiked(!isLiked);
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl overflow-hidden mb-8 group"
        >
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link href={`/profile/${post.creator.id}`}>
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 cursor-pointer">
                            <img src={post.creator.avatar} alt={post.creator.name} className="w-full h-full object-cover" />
                        </div>
                    </Link>
                    <div>
                        <Link href={`/profile/${post.creator.id}`}>
                            <h4 className="font-bold text-white text-sm hover:text-primary cursor-pointer transition-colors">{post.creator.name}</h4>
                        </Link>
                        <p className="text-xs text-gray-400">{post.creator.role}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                    <MoreHorizontal className="w-5 h-5" />
                </Button>
            </div>

            {/* Media Content */}
            <div className="relative w-full bg-black/50 overflow-hidden group-hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] transition-all duration-500">

                {/* 3D Content - Special Handling */}
                {(post.content.type === '3d_model' || post.content.type === '3d_asset') ? (
                    <div className="w-full h-[500px] relative z-20"> {/* z-20 to sit above any potential click catchers */}
                        <ThreeDViewer src={post.content.src} autoRotate={true} />
                    </div>
                ) : (
                    /* Standard 2D Content */
                    <div className={`relative w-full ${post.content.aspectRatio === 'square' ? 'aspect-square' : 'aspect-video'}`}>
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
                                className="w-full h-full object-cover"
                            />
                        )}

                        {/* Overlay Actions for 2D Media */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                            <Link href={`/exhibition/${post.id}`} className="pointer-events-auto">
                                <Button variant="secondary" size="icon" className="rounded-full bg-black/50 backdrop-blur-md border border-white/10 hover:bg-primary hover:text-black">
                                    <Maximize2 className="w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Interaction Bar */}
            <div className="px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${isLiked ? "text-pink-500" : "text-gray-300 hover:text-pink-500"}`}
                    >
                        <Heart className={`w-6 h-6 ${isLiked ? "fill-current" : ""}`} />
                        <span>{likesCount}</span>
                    </button>

                    <button className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-primary transition-colors">
                        <Share2 className="w-6 h-6" />
                    </button>
                </div>

                <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`text-gray-300 hover:text-primary transition-colors ${isSaved ? "text-primary fill-primary" : ""}`}
                >
                    <Bookmark className={`w-6 h-6 ${isSaved ? "fill-current" : ""}`} />
                </button>
            </div>

            {/* Details */}
            <div className="p-4 pt-3">
                <h3 className="font-bold text-lg text-white mb-1">{post.title}</h3>
                <p className="text-sm text-gray-300 mb-3 line-clamp-2">{post.description}</p>

                <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, i) => (
                        <span key={i} className="text-xs text-primary hover:underline cursor-pointer">#{tag}</span>
                    ))}
                </div>
            </div>
        </motion.article>
    );
}
