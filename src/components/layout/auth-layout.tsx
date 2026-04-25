"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export function AuthLayout({ children, className = "max-w-md" }: { children: React.ReactNode, className?: string }) {
    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center relative overflow-hidden p-6">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

            {/* Animated Orbs */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"
            />
            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 50, 0],
                    scale: [1, 1.5, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Content */}
            <div className={`relative z-10 w-full ${className} flex flex-col items-center justify-center`}>
                <div className="text-center mb-8 w-full">
                    <Link href="/" className="inline-block text-3xl font-bold tracking-tighter group relative">
                        <span className="relative z-10 text-white">EXPOSIA</span>
                        <span className="text-primary group-hover:text-white transition-colors duration-300">.</span>
                    </Link>
                </div>
                {children}
            </div>
        </div>
    );
}
