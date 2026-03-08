"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { UploadCloud, File as FileIcon, X } from "lucide-react"
import { useCallback, useState } from "react"
import { UploadState } from "@/components/upload/upload-wizard"

interface StepFileProps {
    data: UploadState
    onChange: (files: { assetFile?: File; previewFile?: File }) => void
}

export function StepFile({ data, onChange }: StepFileProps) {
    const [dragActive, setDragActive] = useState(false)

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            // Assume first file is asset
            onChange({ assetFile: e.dataTransfer.files[0] })
        }
    }, [onChange])

    const handleAssetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onChange({ assetFile: e.target.files[0] })
        }
    }

    const handlePreviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onChange({ previewFile: e.target.files[0] })
        }
    }

    // Helper to get accepted extensions
    const getAcceptedExtensions = (type: string) => {
        switch (type) {
            case "3d_model": return ".glb,.gltf,.obj,.fbx,.zip,.rar"
            case "image": return "image/*"
            case "video": return "video/*"
            case "design": return ".psd,.ai,.fig,.sketch"
            default: return "*/*"
        }
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Upload your files</h2>
                <p className="text-gray-400">Supported formats: {getAcceptedExtensions(data.assetType).replace(/\*/g, "")}</p>
            </div>

            {/* Main Asset Upload */}
            <div
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${dragActive
                    ? "border-primary bg-primary/5"
                    : "border-white/10 hover:border-white/20 hover:bg-white/5"
                    } ${data.assetFile ? "border-green-500/50 bg-green-500/5" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleAssetChange}
                    accept={getAcceptedExtensions(data.assetType)}
                />

                <div className="flex flex-col items-center justify-center space-y-4">
                    {data.assetFile ? (
                        <>
                            <div className="bg-green-500/10 p-4 rounded-full">
                                <FileIcon className="w-8 h-8 text-green-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">{data.assetFile.name}</h3>
                                <p className="text-sm text-gray-400">{(data.assetFile.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className="z-10 mt-2"
                                onClick={(e) => {
                                    e.preventDefault()
                                    onChange({ assetFile: undefined })
                                }}
                            >
                                <X className="w-4 h-4 mr-2" /> Remove
                            </Button>
                        </>
                    ) : (
                        <>
                            <div className="bg-white/5 p-4 rounded-full">
                                <UploadCloud className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold text-white">
                                Drag & drop your asset or Browse
                            </h3>
                        </>
                    )}
                </div>
            </div>

            {/* Preview Image Upload (Secondary) */}
            <Card className="p-6 bg-black/40 border-white/10">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-semibold text-white">Preview Image / Thumbnail</h4>
                        <p className="text-sm text-gray-400">Publicly visible cover (Required for non-image assets)</p>
                    </div>
                    <div>
                        <label className="cursor-pointer bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-md text-sm transition-colors">
                            {data.previewFile ? "Change File" : "Upload Thumbnail"}
                            <input type="file" className="hidden" accept="image/*" onChange={handlePreviewChange} />
                        </label>
                    </div>
                </div>
                {data.previewFile && (
                    <div className="mt-4 flex items-center gap-3 bg-white/5 p-3 rounded-lg">
                        <FileIcon className="w-4 h-4 text-primary" />
                        <span className="text-sm text-gray-200">{data.previewFile.name}</span>
                    </div>
                )}
            </Card>
        </div>
    )
}
