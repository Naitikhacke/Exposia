"use client";
import { motion } from "framer-motion";
import { Upload, Palette, Share2, DollarSign } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Create & Upload",
        description: "Upload your high-res artwork, 3D models, or videos. We support all major formats.",
        icon: Upload,
    },
    {
        id: 2,
        title: "Customize Portfolio",
        description: "Choose from our premium glassmorphic templates to showcase your work in style.",
        icon: Palette,
    },
    {
        id: 3,
        title: "Gain Exposure",
        description: "Get featured on our trending page and connect with a global audience of creatives.",
        icon: Share2,
    },
    {
        id: 4,
        title: "Monetize Assets",
        description: "Sell your digital assets, presets, and source files directly in our marketplace.",
        icon: DollarSign,
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-6"
                >
                    How <span className="text-primary">Exposia</span> Works
                </motion.h2>
            </div>

            <div className="relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent -translate-y-1/2 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6 border border-primary/30 shadow-[0_0_20px_rgba(0,240,255,0.2)] relative group">
                                <div className="absolute inset-0 rounded-full bg-primary/10 blur-md group-hover:blur-xl transition-all duration-300" />
                                <step.icon className="w-8 h-8 text-primary relative z-10" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-sm border border-black">
                                    {step.id}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
