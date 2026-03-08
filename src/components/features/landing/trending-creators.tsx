"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";

const creators = [
    { name: "Alex Rivera", role: "3D Artist", color: "bg-blue-500", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop" },
    { name: "Sarah Chen", role: "UI Designer", color: "bg-purple-500", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop" },
    { name: "Mike Ross", role: "Photographer", color: "bg-pink-500", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1000&auto=format&fit=crop" },
    { name: "Elena V", role: "Illustrator", color: "bg-yellow-500", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop" },
];

export function TrendingCreators() {
    return (
        <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Trending Creators</h2>
                    <p className="text-gray-400 text-lg">Discover the best talent on Exposia this week.</p>
                </div>
                <Link href="/explore">
                    <Button variant="outline" className="hidden md:flex gap-2 group border-white/10 hover:bg-white/5 hover:text-white">
                        View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {creators.map((creator, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="overflow-hidden group cursor-pointer border-none bg-transparent h-full relative">
                            <CardContent className="p-0 relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors duration-500">
                                {/* Creator Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${creator.image})`, backgroundColor: '#1a1a1a' }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                    <Button size="icon" variant="glass" className="rounded-full hover:bg-primary hover:text-black border-none">
                                        <UserPlus className="w-4 h-4" />
                                    </Button>
                                </div>

                                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{creator.name}</h3>
                                    <p className="text-sm text-gray-300 font-medium tracking-wide uppercase mb-4">{creator.role}</p>

                                    <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                                        <Button size="sm" variant="secondary" className="w-full bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            View Profile
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 text-center md:hidden">
                <Link href="/explore">
                    <Button variant="outline" className="w-full py-6 text-lg">View All Creators</Button>
                </Link>
            </div>
        </section>
    );
}
