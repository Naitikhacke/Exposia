"use client";

import { Button } from "@/components/ui/button";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { ArrowLeft, Share2, Info, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toggleLike } from "@/actions/projects";
import { Heart } from "lucide-react";

interface ProjectViewerProps {
    project: {
        id: string;
        title: string;
        description: string;
        imageUrl: string | null;
        fileUrl: string | null;
        uploadType: string;
        user: {
            id: string;
            firstName: string;
            lastName: string;
        };
        isOwner: boolean;
        userId: string;
        likesCount?: number;
        isLiked?: boolean;
    };
    currentUser: { id: string } | null;
}

function ModelViewer({ url }: { url: string }) {
    // Basic GLTF viewer
    // Note: In a real app, we'd handle loading errors and center the model
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
}

export function ProjectViewer({ project, currentUser }: ProjectViewerProps) {
    const router = useRouter();
    const [isLiked, setIsLiked] = useState(project.isLiked || false);
    const [likesCount, setLikesCount] = useState(project.likesCount || 0);

    const handleLike = async () => {
        if (!currentUser) {
            router.push('/login');
            return;
        }

        const newIsLiked = !isLiked;
        const newLikesCount = newIsLiked ? likesCount + 1 : likesCount - 1;

        setIsLiked(newIsLiked);
        setLikesCount(newLikesCount);

        try {
            const result = await toggleLike(project.id);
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

    const renderContent = () => {
        if (project.uploadType === '3d_model' && project.fileUrl) {
            return (
                <div className="w-full h-full bg-black/20">
                    <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
                        <Suspense fallback={null}>
                            <ambientLight intensity={0.5} />
                            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={2048} castShadow />
                            <ModelViewer url={project.fileUrl} />
                            <Environment preset="city" />
                            <OrbitControls autoRotate />
                        </Suspense>
                    </Canvas>
                </div>
            );
        } else if (project.uploadType === 'video' && project.fileUrl) {
            return (
                <video
                    src={project.fileUrl}
                    controls
                    className="w-full h-full object-contain bg-black"
                />
            );
        } else {
            // Default to image (using imageUrl or fileUrl if image type)
            return (
                <img
                    src={project.imageUrl || project.fileUrl || "/placeholder.jpg"}
                    alt={project.title}
                    className="w-full h-full object-contain bg-black"
                />
            );
        }
    };

    return (
        <div className="flex flex-col h-screen bg-black text-white">
            {/* Header */}
            <header className="h-16 border-b border-white/5 bg-black/80 backdrop-blur-xl px-4 flex items-center justify-between shrink-0">
                <Button
                    variant="ghost"
                    className="text-gray-400 hover:text-white gap-2"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </Button>

                <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold hidden md:block opacity-50">Viewing Project</p>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                        <Share2 className="w-4 h-4" />
                    </Button>
                    {/* Read-only: No edit button even if owner (for now per requirements) */}
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Visualizer Area */}
                <div className="flex-1 relative bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
                    {renderContent()}
                </div>

                {/* Sidebar Info */}
                <aside className="w-96 border-l border-white/5 bg-black/90 flex flex-col overflow-hidden shrink-0 z-10 glass">
                    <div className="p-6 overflow-y-auto custom-scrollbar flex-1 pb-20">
                        <div>
                            <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
                            <Link href={`/profile/${project.user.id}`} className="flex items-center gap-2 text-primary hover:underline w-fit">
                                <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                                    <User className="w-3 h-3 text-primary" />
                                </span>
                                <span className="text-sm font-medium">{project.user.firstName} {project.user.lastName}</span>
                            </Link>

                            <div className="flex items-center gap-4 mt-8">
                                <button
                                    onClick={handleLike}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${isLiked ? "bg-accent/20 text-accent border border-accent/30" : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/20 hover:text-white"
                                        }`}
                                >
                                    <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                                    <span className="font-bold">{likesCount}</span>
                                </button>

                                <Button variant="ghost" size="icon" className="h-10 w-10 bg-white/5 border border-white/10 text-gray-400 hover:text-white">
                                    <Share2 className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>

                        <div className="mt-6 space-y-2">
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Description</h3>
                            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                                {project.description || "No description provided."}
                            </p>
                            {!project.description && (
                                <div className="flex items-center gap-2 text-yellow-500/50 text-xs italic">
                                    <Info className="w-3 h-3" />
                                    <span>No detailed description</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-10 pt-6 border-t border-white/5">
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 rounded bg-white/5 text-gray-400 text-xs border border-white/5">
                                    {project.uploadType === '3d_model' ? '3D Asset' : project.uploadType === 'video' ? 'Video' : 'Image'}
                                </span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
