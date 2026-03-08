"use client";

import { Canvas, useLoader, useThree } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment } from "@react-three/drei";
import { Suspense, Component, ReactNode, useMemo, useLayoutEffect, useRef } from "react";
import { Loader2, AlertTriangle } from "lucide-react";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader.js";
import { useInView } from "framer-motion";
import * as THREE from "three";

interface ThreeDViewerProps {
    src: string;
    alt?: string;
    autoRotate?: boolean;
}

// Error Boundary
class ViewerErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
    constructor(props: { children: ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() { return { hasError: true }; }
    componentDidCatch(error: any) { console.error("3D Viewer Error:", error); }
    render() {
        if (this.state.hasError) return <ErrorFallback />;
        return this.props.children;
    }
}

function LoadingSpinner() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 bg-black/80 backdrop-blur-sm z-10 transition-opacity duration-500">
            <Loader2 className="w-8 h-8 animate-spin text-primary mb-2" />
            <p className="text-xs font-mono text-primary/80">LOADING ASSET</p>
        </div>
    );
}

function ErrorFallback() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 bg-gray-950">
            <AlertTriangle className="w-10 h-10 text-yellow-500 mb-3" />
            <p className="text-sm font-medium">Preview Unavailable</p>
            <p className="text-xs text-gray-600 mt-1">Could not load 3D model</p>
        </div>
    );
}

// FOOLPROOF AUTO-CENTERING COMPONENT
function AutoCenter({ children }: { children: ReactNode }) {
    const group = useRef<THREE.Group>(null);
    const { camera } = useThree();

    useLayoutEffect(() => {
        if (!group.current) return;

        // 1. Reset Transforms
        group.current.position.set(0, 0, 0);
        group.current.scale.set(1, 1, 1);
        group.current.updateMatrixWorld(true);

        // 2. Measure Bounding Box
        const box = new THREE.Box3().setFromObject(group.current);
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);

        if (size.lengthSq() === 0) return; // Empty model

        // 3. Center the model at 0,0,0
        group.current.position.sub(center); // Move model so its center is at world 0,0,0

        // 4. Scale to fit in a generic 4x4x4 box
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 4 / maxDim;
        group.current.scale.set(scale, scale, scale);

        // 5. Adjust Camera
        camera.position.set(4, 3, 5);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

    }, [children, camera]);

    return <group ref={group}>{children}</group>;
}

function Model({ src }: { src: string }) {
    const manager = useMemo(() => {
        const m = new THREE.LoadingManager();
        m.setURLModifier((url) => {
            if (url.startsWith('http') || url.startsWith('data:') || url.startsWith('blob:')) return url;
            return url.split('/').pop() || url;
        });
        return m;
    }, []);

    const isObj = src.toLowerCase().endsWith(".obj");
    const isGltf = src.toLowerCase().endsWith(".gltf") || src.toLowerCase().endsWith(".glb");

    if (isGltf) {
        const { scene } = useGLTF(src);
        // Clone the scene so multiple instances don't share and steal the object
        const clonedScene = useMemo(() => scene.clone(true), [scene]);
        return <primitive object={clonedScene} />;
    }

    if (isObj) {
        const path = src.substring(0, src.lastIndexOf('/') + 1);
        const mtlSrc = src.replace(/\.obj$/i, ".mtl");

        const materials = useLoader(MTLLoader, mtlSrc, (loader) => {
            loader.manager = manager;
            loader.setResourcePath(path);
        });

        const obj = useLoader(OBJLoader, src, (loader) => {
            loader.manager = manager;
            if (materials) {
                materials.preload();
                loader.setMaterials(materials as any);
            }
        });

        // Clone the obj so multiple instances don't share and steal the object
        const clonedObj = useMemo(() => obj.clone(true), [obj]);
        return <primitive object={clonedObj} />;
    }
    return null;
}

export function ThreeDViewer({ src, autoRotate = false }: ThreeDViewerProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { margin: "200px" });

    // Memoize the model component to prevent AutoCenter from resetting on every render
    const modelComponent = useMemo(() => <Model src={src} />, [src]);

    if (!src) return <ErrorFallback />;

    return (
        <div
            ref={ref}
            className="w-full h-full min-h-[500px] relative bg-neutral-900 overflow-hidden group/viewer"
            onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}
            onMouseDown={(e) => { e.stopPropagation(); }}
            onTouchStart={(e) => { e.stopPropagation(); }}
        >
            {isInView ? (
                <ViewerErrorBoundary>
                    <Suspense fallback={<LoadingSpinner />}>
                        <Canvas
                            dpr={[1, 2]}
                            shadows
                            gl={{ preserveDrawingBuffer: true, alpha: true }}
                        >
                            <Environment preset="city" />

                            <ambientLight intensity={0.8} />
                            <directionalLight position={[10, 10, 5]} intensity={1.5} />

                            <AutoCenter>
                                {modelComponent}
                            </AutoCenter>

                            <gridHelper args={[10, 10, 0x444444, 0x222222]} />

                            <OrbitControls
                                makeDefault
                                autoRotate={autoRotate}
                                autoRotateSpeed={0.5}
                                enableZoom={true}
                                enablePan={true}
                            />
                        </Canvas>
                    </Suspense>
                </ViewerErrorBoundary>
            ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                    <p className="text-xs uppercase tracking-widest">Load on Scroll</p>
                </div>
            )}

            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 pointer-events-none">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-white">Interactive 3D</span>
            </div>
        </div>
    );
}

useGLTF.preload = (src: string) => useGLTF.preload(src);
