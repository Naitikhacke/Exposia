"use client";

import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight, Info, Share2, Heart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExhibitionPage() {
    const [showInfo, setShowInfo] = useState(true);

    return (
        <div className="fixed inset-0 bg-black z-50 overflow-hidden">
            {/* Background / 3D Scene Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60 z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5" />
            </div>

            {/* Top Controls */}
            <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-start">
                <Link href="/">
                    <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full h-12 w-12 p-0">
                        <X className="w-6 h-6" />
                    </Button>
                </Link>

                <div className="flex gap-4">
                    <Button
                        variant="ghost"
                        onClick={() => setShowInfo(!showInfo)}
                        className={`text-white hover:bg-white/10 rounded-full h-12 w-12 p-0 ${showInfo ? "bg-white/10" : ""}`}
                    >
                        <Info className="w-6 h-6" />
                    </Button>
                    <Button variant="neon" className="rounded-full h-12 px-6">
                        Buy Now
                    </Button>
                </div>
            </div>

            {/* Navigation */}
            <div className="absolute inset-y-0 left-0 z-20 flex items-center px-4">
                <Button variant="ghost" className="text-white/50 hover:text-white hover:bg-white/5 rounded-full h-16 w-16 p-0">
                    <ChevronLeft className="w-10 h-10" />
                </Button>
            </div>
            <div className="absolute inset-y-0 right-0 z-20 flex items-center px-4">
                <Button variant="ghost" className="text-white/50 hover:text-white hover:bg-white/5 rounded-full h-16 w-16 p-0">
                    <ChevronRight className="w-10 h-10" />
                </Button>
            </div>

            {/* Info Panel */}
            <AnimatePresence>
                {showInfo && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="absolute bottom-0 left-0 right-0 p-8 z-20 bg-gradient-to-t from-black via-black/80 to-transparent pt-32"
                    >
                        <div className="max-w-4xl mx-auto flex items-end justify-between">
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 text-glow">Virtual Exhibition</h1>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 bg-zinc-800">
                                            {/* Generic avatar icon placeholder */}
                                            <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-500">EX</div>
                                        </div>
                                        <span className="text-white font-medium">Exposia Creator</span>
                                    </div>
                                    <span className="text-gray-400">•</span>
                                    <span className="text-primary">Featured Work</span>
                                </div>
                                <p className="text-gray-300 max-w-xl text-lg leading-relaxed">
                                    Experiencing the next generation of creative digital assets in an immersive virtual environment.
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <Button variant="ghost" className="text-white hover:text-pink-500 hover:bg-white/5 gap-2 h-12 px-6 text-lg">
                                    <Heart className="w-6 h-6" /> 2.4k
                                </Button>
                                <Button variant="ghost" className="text-white hover:text-primary hover:bg-white/5 gap-2 h-12 px-6 text-lg">
                                    <Share2 className="w-6 h-6" /> Share
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
