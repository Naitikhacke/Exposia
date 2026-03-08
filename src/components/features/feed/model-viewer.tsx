"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { useGLTF, Stage, PresentationControls, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader.js";
import * as THREE from "three";

interface ModelViewerProps {
    src: string;
    alt?: string;
    autoRotate?: boolean;
}

function Model({ src }: { src: string }) {
    // Basic extension check
    const isObj = src.toLowerCase().endsWith(".obj");
    const isGltf = src.toLowerCase().endsWith(".gltf") || src.toLowerCase().endsWith(".glb");

    // Standard GLTF/GLB
    if (isGltf) {
        const { scene } = useGLTF(src);
        return <primitive object={scene} />;
    }

    // OBJ Handling
    if (isObj) {
        // We try to find a matching .mtl file in the same directory by replacing extension
        // This is a naive guesswork but works for standard pair uploads.
        const mtlSrc = src.replace(/\.obj$/i, ".mtl");

        // Try to load material first
        const materials = useLoader(MTLLoader, mtlSrc, (loader) => {
            loader.setResourcePath(src.substring(0, src.lastIndexOf('/') + 1));
        }, (error) => {
            // If MTL load fails, standard OBJ load will proceed without material
            console.warn("MTL not found or failed:", error);
        });

        const obj = useLoader(OBJLoader, src, (loader) => {
            if (materials) {
                materials.preload();
                loader.setMaterials(materials);
            }
        });

        return <primitive object={obj} />;
    }

    return null;
}

export function ModelViewer({ src, autoRotate = false }: ModelViewerProps) {
    return (
        <div
            className="w-full h-full relative bg-gray-900 cursor-grab active:cursor-grabbing"
            onClick={(e) => e.stopPropagation()} // Stop navigation
            onMouseDown={(e) => e.stopPropagation()}
        >
            <Suspense
                fallback={
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                        <Loader2 className="w-8 h-8 animate-spin" />
                    </div>
                }
            >
                <Canvas dpr={[1, 2]} shadows camera={{ fov: 45 }}>
                    <color attach="background" args={["#101010"]} />
                    {/* PresentationControls removed for now to favor standard OrbitControls interaction in feed */}
                    <Stage environment="city" intensity={0.5}>
                        <Model src={src} />
                    </Stage>
                    <OrbitControls
                        makeDefault
                        autoRotate={autoRotate}
                        autoRotateSpeed={0.5}
                        enableZoom={true}
                        enablePan={true}
                        minPolarAngle={0}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                </Canvas>
            </Suspense>

            <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs text-white pointer-events-none">
                3D Interactive
            </div>
        </div>
    );
}

// Preload GLTF only
useGLTF.preload = (src: string) => useGLTF.preload(src);
