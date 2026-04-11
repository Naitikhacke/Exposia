"use client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Layers, Image, Video, Box, ShoppingBag, Sparkles } from "lucide-react";

const features = [
    {
        title: "Portfolio Showcase",
        description: "Display your work in stunning high-resolution grids with custom layouts.",
        icon: Layers,
    },
    {
        title: "Exhibition Mode",
        description: "Immersive fullscreen gallery experience that puts your art center stage.",
        icon: Box,
    },
    {
        title: "Multi-Format Upload",
        description: "Support for Images, Videos, UI Case Studies, and interactive 3D Models.",
        icon: Image,
    },
    {
        title: "AI Curation",
        description: "Smart tagging and layout suggestions to make your portfolio stand out.",
        icon: Sparkles,
    },
    {
        title: "Marketplace",
        description: "Sell your digital assets, presets, and templates directly to fans.",
        icon: ShoppingBag,
    },
    {
        title: "Creator Stats",
        description: "Deep analytics on views, likes, and engagement to grow your audience.",
        icon: Video,
    },
];

export function FeaturesSection() {
    return (
        <section id="features" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-6 text-glow"
                >
                    Everything You Need to <span className="text-primary">Shine</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-gray-400 max-w-2xl mx-auto text-lg"
                >
                    Built for the modern creator. Exposia combines premium aesthetics with powerful tools to help you succeed.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="h-full bg-white/5 border-white/10 hover:bg-white/10 hover:neon-border group transition-all duration-500 overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardHeader className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors border border-primary/20 group-hover:scale-110 duration-300 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                                    <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <CardTitle className="text-xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="relative z-10">
                                <CardDescription className="text-base leading-relaxed group-hover:text-gray-300 transition-colors">{feature.description}</CardDescription>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
