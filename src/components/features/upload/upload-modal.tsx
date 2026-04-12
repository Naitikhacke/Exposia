"use client";

import { Button } from "@/components/ui/button";
import { X, Upload, Image as ImageIcon, Video, Box, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { createPost } from "@/actions/upload";
import { supabaseClient } from "@/lib/supabaseClient";

interface UploadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function UploadModal({ isOpen, onClose }: UploadModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [selectedType, setSelectedType] = useState<"image" | "video" | "3d" | "3d_asset">("image");
    const [files, setFiles] = useState<FileList | null>(null);
    const [file, setFile] = useState<File | null>(null); // Main file legacy support or single file reference
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [tags, setTags] = useState("");
    const [price, setPrice] = useState("");

    // File handler
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFiles(e.target.files);
            setFile(e.target.files[0]); // Just for preview/logic check
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        // Drag and drop folders is tricky in browser, usually limited to files.
        // We will stick to single file or requiring the input picker for folders for now.
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFiles(e.dataTransfer.files);
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleSubmit = async () => {
        if (!files || files.length === 0) return;
        setIsLoading(true);

        try {
            const uploadedUrls: { name: string, url: string }[] = [];
            const uniqueFolder = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const fileWithProp = file as File & { webkitRelativePath?: string };
                const relativePath = fileWithProp.webkitRelativePath || file.name;
                const safePath = relativePath.replace(/[^a-zA-Z0-9.\-_]/g, '_');
                const cloudPath = `${uniqueFolder}/${safePath}`;

                const { data, error } = await supabaseClient.storage
                    .from('public_assets')
                    .upload(cloudPath, file, { cacheControl: '3600', upsert: false });

                if (error) {
                    throw new Error(`Upload failed for ${file.name}: ${error.message}`);
                }

                const { data: urlData } = supabaseClient.storage
                    .from('public_assets')
                    .getPublicUrl(cloudPath);

                uploadedUrls.push({ name: file.name, url: urlData.publicUrl });
            }

            const formData = new FormData();
            formData.append("uploadedUrls", JSON.stringify(uploadedUrls));
            formData.append("title", title);
            formData.append("description", description);
            formData.append("tags", tags);
            formData.append("type", selectedType);
            if (price) formData.append("price", price);

            const result = await createPost(formData);

            if (result?.success) {
                onClose();
                // Reset form
                setFile(null);
                setFiles(null);
                setTitle("");
                setDescription("");
                setTags("");
                setPrice("");
            } else {
                console.error(result?.error);
                alert("Upload failed: " + result?.error);
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred while publishing. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-2xl glass-strong rounded-2xl border border-white/10 overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-white/5">
                        <h2 className="text-xl font-bold text-white">Create New Post</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">

                        {/* Media Type Selection */}
                        <div className="flex gap-4">
                            {[
                                { id: "image", label: "Image", icon: ImageIcon },
                                { id: "video", label: "Video", icon: Video },
                                { id: "3d", label: "3D (Single)", icon: Box },
                                { id: "3d_asset", label: "3D Asset (Folder)", icon: Box },
                            ].map((type) => (
                                <button
                                    key={type.id}
                                    onClick={() => {
                                        setSelectedType(type.id as any);
                                        setFile(null); // Reset file
                                    }}
                                    className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${selectedType === type.id
                                        ? "bg-primary/10 border-primary text-primary"
                                        : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10"
                                        }`}
                                >
                                    <type.icon className="w-6 h-6" />
                                    <span className="text-sm font-medium">{type.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Upload Area */}
                        <div
                            className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${dragActive ? "border-primary bg-primary/5" : "border-white/10 hover:border-white/20 bg-white/5"
                                }`}
                            onDragEnter={() => setDragActive(true)}
                            onDragLeave={() => setDragActive(false)}
                            onDrop={handleDrop}
                            onDragOver={(e) => e.preventDefault()}
                        >
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                onChange={handleFileChange}
                                multiple={selectedType === '3d_asset'}
                                // @ts-expect-error - webkitdirectory is standard but not in React types
                                webkitdirectory={selectedType === '3d_asset' ? "" : undefined}
                                accept={
                                    selectedType === '3d' ? ".glb,.gltf" :
                                        selectedType === 'video' ? "video/*" :
                                            selectedType === 'image' ? "image/*" : undefined
                                }
                            />

                            {file ? (
                                <div className="text-center">
                                    <p className="text-green-400 font-medium mb-2">
                                        {selectedType === '3d_asset' ? "Folder Selected" : "File Selected"}:
                                    </p>
                                    <p className="text-white text-lg truncate max-w-sm mx-auto">
                                        {selectedType === '3d_asset' ? "Standard 3D Asset Folder" : file.name}
                                    </p>
                                    <button onClick={() => setFile(null)} className="text-sm text-red-400 mt-2 hover:underline">Remove</button>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 mx-auto bg-black/50 rounded-full flex items-center justify-center mb-4">
                                        <Upload className="w-8 h-8 text-primary" />
                                    </div>
                                    <p className="text-lg font-medium text-white mb-2">
                                        {selectedType === '3d_asset'
                                            ? "Click 'Browse' to select a folder"
                                            : "Drag and drop or browse"}
                                    </p>
                                    <p className="text-sm text-gray-400 mb-6">
                                        {selectedType === '3d_asset'
                                            ? "Folder must contain .obj/.gltf and textures"
                                            : "Supports standard media formats"}
                                    </p>
                                    <label htmlFor="file-upload">
                                        <div className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 border-white/20 hover:bg-white/10 pointer-events-none cursor-pointer">Browse</div>
                                    </label>
                                </>
                            )}
                        </div>

                        {/* Details Form */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Give your work a title"
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Tell the story behind your work..."
                                    rows={3}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Tags</label>
                                    <input
                                        type="text"
                                        value={tags}
                                        onChange={(e) => setTags(e.target.value)}
                                        placeholder="#cyberpunk, #3d..."
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                    />
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {["#3D", "#Cyberpunk", "#UIUX", "#Illustration", "#Animation", "#Character"].map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => setTags(tags ? `${tags}, ${t}` : t)}
                                                className="px-2 py-1 rounded-md bg-white/5 text-gray-400 text-xs hover:bg-white/10 hover:text-white border border-white/5 transition-colors"
                                            >
                                                + {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Visibility</label>
                                        <div className="relative">
                                            <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors appearance-none">
                                                <option>Public (Feed & Portfolio)</option>
                                                <option>Portfolio Only</option>
                                                <option>Feed Only</option>
                                            </select>
                                            <Eye className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center justify-between">
                                            <span>Price (Optional)</span>
                                            <span className="text-xs text-gray-500">Connect Gateway Later</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-3 text-gray-400">$</span>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={price}
                                                onChange={(e) => setPrice(e.target.value)}
                                                placeholder="0.00"
                                                className="w-full bg-black/50 border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-white/5 flex justify-end gap-4">
                        <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">Cancel</Button>
                        <div className="flex flex-col items-end">
                            <Button variant="neon" className="px-8" onClick={handleSubmit} disabled={isLoading || !file}>
                                {isLoading ? "Publishing..." : "Publish Work"}
                            </Button>
                            {isLoading && <span className="text-xs text-gray-500 mt-2">Large files may take a minute or two...</span>}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
