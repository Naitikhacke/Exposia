"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Stars, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import * as THREE from "three";

function FloatingShape({ position, color, speed = 1, scale = 1 }: { position: [number, number, number], color: string, speed?: number, scale?: number }) {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.getElapsedTime() * 0.2 * speed;
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.3 * speed;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={mesh} position={position} scale={scale}>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={2}
                    wireframe
                    transparent
                    opacity={0.3}
                    roughness={0}
                    metalness={1}
                />
            </mesh>
        </Float>
    );
}

function Scene() {
    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 10]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={2} color="#00F0FF" />
            <pointLight position={[-10, -10, -10]} intensity={2} color="#FF0055" />

            <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />

            <group position={[0, 0, -2]}>
                <FloatingShape position={[-4, 2, 0]} color="#00F0FF" speed={1.2} scale={1.5} />
                <FloatingShape position={[4, -2, 0]} color="#FF0055" speed={0.8} scale={1.2} />
                <FloatingShape position={[0, 4, -5]} color="#7000FF" speed={1} scale={2} />
                <FloatingShape position={[-3, -4, -2]} color="#00F0FF" speed={1.5} />
                <FloatingShape position={[3, 3, -3]} color="#FF0055" speed={0.9} />

                {/* Background shapes for depth */}
                <FloatingShape position={[-6, 0, -10]} color="#7000FF" speed={0.5} scale={3} />
                <FloatingShape position={[6, 5, -8]} color="#00F0FF" speed={0.7} scale={2.5} />
            </group>

            <Environment preset="city" />
        </>
    );
}

export function Hero() {
    return (
        <section className="relative min-h-[100svh] py-24 w-full overflow-hidden flex flex-col items-center justify-center bg-black">
            <div className="absolute inset-0 z-0 opacity-60">
                <Canvas dpr={[1, 2]}>
                    <Suspense fallback={null}>
                        <Scene />
                    </Suspense>
                </Canvas>
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-0 pointer-events-none" />

            {/* Radial gradient overlay for better text contrast */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] z-0 pointer-events-none opacity-80" />

            <div className="z-10 text-center px-4 max-w-5xl mx-auto space-y-6 pointer-events-none select-none relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="inline-block mb-4 px-5 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                        <span className="text-primary text-xs md:text-sm font-medium tracking-widest uppercase">The Future of Creativity</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter mb-4 text-white leading-none drop-shadow-2xl">
                        GET THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary animate-gradient-x neon-text">EXPOSURE</span> YOU ALWAYS <span className="text-primary neon-text">NEEDED</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed drop-shadow-lg">
                        The next-generation portfolio platform for <span className="text-white font-medium">artists, designers & visionaries</span>.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto"
                >
                    <Button asChild variant="neon" size="lg" className="text-base px-8 py-6 rounded-full font-bold tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] hover:scale-105 transition-all duration-300">
                        <Link href="/signup">
                            Create Portfolio
                        </Link>
                    </Button>
                    <Button asChild variant="glass" size="lg" className="text-base px-8 py-6 rounded-full font-medium hover:bg-white/10 hover:scale-105 transition-all duration-300 border-white/20">
                        <Link href="#features" scroll={true}>
                            Explore Creators
                        </Link>
                    </Button>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-0 right-0 flex justify-center z-20 pointer-events-none"
            >
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to Explore</span>
                    <div className="w-[1px] h-16 bg-gradient-to-b from-primary/0 via-primary to-primary/0 animate-pulse" />
                </div>
            </motion.div>
        </section>
    );
}
