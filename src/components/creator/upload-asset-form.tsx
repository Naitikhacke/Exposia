"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createAsset } from "@/actions/creator";
import { Upload, X, File as FileIcon, Folder, Image as ImageIcon, Video, Box, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function UploadAssetForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [uploadType, setUploadType] = useState<"image" | "video" | "3d" | "3d_asset">("image");
    const [files, setFiles] = useState<FileList | null>(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("3D Models");
    const [tags, setTags] = useState("");
    const [price, setPrice] = useState("");
    const [isPaid, setIsPaid] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFiles(e.target.files);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!files || files.length === 0) return;
        setIsLoading(true);

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            // Needed to support folder structure or just flat list
            // If webkitRelativePath is present, we might want to use it, but actions/creator.ts handles flat or name
            formData.append("file", files[i]);
        }

        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
        formData.append("tags", tags);
        formData.append("type", uploadType);
        formData.append("price", isPaid ? price : "0");

        const result = await createAsset(formData);

        if (result?.success) {
            router.push("/creator/dashboard/assets");
        } else {
            console.error(result?.error);
            alert("Upload failed: " + result?.error);
        }
        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Media Upload */}
                <div className="space-y-6">
                    <Label className="text-lg font-semibold text-white">Asset Type & Files</Label>

                    <div className="grid grid-cols-2 gap-3">
                        <TypeButton
                            active={uploadType === "image"}
                            onClick={() => setUploadType("image")}
                            icon={ImageIcon}
                            label="Image"
                        />
                        <TypeButton
                            active={uploadType === "video"}
                            onClick={() => setUploadType("video")}
                            icon={Video}
                            label="Video"
                        />
                        <TypeButton
                            active={uploadType === "3d"}
                            onClick={() => setUploadType("3d")}
                            icon={Box}
                            label="3D Model (Single)"
                        />
                        <TypeButton
                            active={uploadType === "3d_asset"}
                            onClick={() => setUploadType("3d_asset")}
                            icon={Folder}
                            label="3D Asset (Folder)"
                        />
                    </div>

                    <div className="border-2 border-dashed border-white/10 rounded-xl p-8 bg-black/20 hover:bg-black/40 transition-colors text-center relative group">
                        <input
                            type="file"
                            id="file-upload"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                            multiple={uploadType === "3d_asset"}
                            // @ts-expect-error - webkitdirectory is standard but not in React types
                            webkitdirectory={uploadType === "3d_asset" ? "" : undefined}
                            accept={
                                uploadType === "image" ? "image/*" :
                                    uploadType === "video" ? "video/*" :
                                        uploadType === "3d" ? ".glb,.gltf,.obj" : undefined
                            }
                        />
                        <div className="pointer-events-none">
                            {files && files.length > 0 ? (
                                <div className="space-y-2">
                                    <div className="text-green-400 font-medium text-lg">
                                        {files.length} File{files.length > 1 ? "s" : ""} Selected
                                    </div>
                                    <p className="text-sm text-gray-400 truncate max-w-[200px] mx-auto">
                                        {files[0].name} {files.length > 1 && `+ ${files.length - 1} more`}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto text-gray-400 group-hover:text-white transition-colors">
                                        <Upload className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">Click to upload</p>
                                        <p className="text-sm text-gray-500">
                                            {uploadType === "3d_asset" ? "Select a folder containing your assets" : "Select a file"}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: Metadata */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="title" className="text-white">Title</Label>
                        <Input
                            id="title"
                            required
                            placeholder="Cyberpunk City Street"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-black/50 border-white/10 text-white"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="difficulty" className="text-white">Category</Label>
                        <select
                            className="flex h-10 w-full rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>3D Models</option>
                            <option>Textures & Materials</option>
                            <option>HDRI</option>
                            <option>Scripts & Plugins</option>
                            <option>UI Kits</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="tags" className="text-white">Tags</Label>
                        <Input
                            id="tags"
                            placeholder="Separate with commas..."
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            className="bg-black/50 border-white/10 text-white"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="desc" className="text-white">Description</Label>
                        <Textarea
                            id="desc"
                            rows={4}
                            placeholder="Describe your asset breakdown..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="bg-black/50 border-white/10 text-white resize-none"
                        />
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center space-x-2 mb-4">
                            <input
                                type="checkbox"
                                id="isPaid"
                                checked={isPaid}
                                onChange={(e) => setIsPaid(e.target.checked)}
                                className="rounded border-gray-600 bg-black/50 text-blue-600 focus:ring-blue-500"
                            />
                            <Label htmlFor="isPaid" className="text-white cursor-pointer">This is a paid asset</Label>
                        </div>

                        {isPaid && (
                            <div className="space-y-2">
                                <Label htmlFor="price" className="text-white">Price ($)</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    min="0.5"
                                    step="0.01"
                                    placeholder="9.99"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="bg-black/50 border-white/10 text-white"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4 pt-6">
                <Button variant="ghost" type="button" onClick={() => router.back()} className="text-gray-400 hover:text-white">
                    Cancel
                </Button>
                <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-500 min-w-[150px]">
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                        </>
                    ) : "Publish Asset"}
                </Button>
            </div>
        </form>
    );
}

function TypeButton({ active, onClick, icon: Icon, label }: any) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${active
                    ? "bg-blue-500/20 border-blue-500 text-white"
                    : "bg-black/40 border-white/5 text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
        >
            <Icon className="w-5 h-5 mb-2" />
            <span className="text-xs font-medium">{label}</span>
        </button>
    )
}
