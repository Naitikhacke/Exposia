"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ModelViewer } from "@/components/features/feed/model-viewer"
import { Eye, FileText, Image as ImageIcon } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { UploadState } from "@/components/upload/upload-wizard"

interface StepPreviewProps {
    data: UploadState
    onPublish: () => void
    isPublishing: boolean
}

export function StepPreview({ data, onPublish, isPublishing }: StepPreviewProps) {
    const assetUrl = useMemo(() => {
        if (!data.assetFile) return ""
        return URL.createObjectURL(data.assetFile)
    }, [data.assetFile])

    const previewUrl = useMemo(() => {
        if (!data.previewFile) return ""
        return URL.createObjectURL(data.previewFile)
    }, [data.previewFile])

    // Cleanup URLs
    useEffect(() => {
        return () => {
            if (assetUrl) URL.revokeObjectURL(assetUrl)
            if (previewUrl) URL.revokeObjectURL(previewUrl)
        }
    }, [assetUrl, previewUrl])

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Ready to Publish?</h2>
                <p className="text-gray-400">Review your listing before it goes live.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visual Preview */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Preview</h3>
                    <div className="aspect-square bg-black/40 rounded-xl overflow-hidden border border-white/10 relative">
                        {data.assetType === "3d_model" ? (
                            <ModelViewer src={assetUrl} autoRotate />
                        ) : data.assetType === "video" ? (
                            <video src={assetUrl} controls className="w-full h-full object-cover" />
                        ) : data.assetType === "image" ? (
                            <img src={assetUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                                ) : (
                                    <FileText className="w-16 h-16 mb-4" />
                                )}
                                {!previewUrl && <p>No Preview Available</p>}
                            </div>
                        )}

                        {data.isPaid && (
                            <div className="absolute top-3 right-3 bg-primary text-black font-bold px-3 py-1 rounded-full shadow-lg">
                                ${data.price}
                            </div>
                        )}
                    </div>
                </div>

                {/* Details Summary */}
                <div className="space-y-6">
                    <Card className="p-6 bg-black/40 border-white/10 space-y-4">
                        <div>
                            <h3 className="text-2xl font-bold text-white">{data.title}</h3>
                            <p className="text-sm text-gray-400 mt-1 capitalize">{data.category} • {data.assetType.replace('_', ' ')}</p>
                        </div>

                        <div className="prose prose-invert text-sm text-gray-300 max-h-40 overflow-y-auto">
                            {data.description || "No description provided."}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {data.tags.split(',').map((tag: string, i: number) => (
                                <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded-full text-gray-300">
                                    #{tag.trim()}
                                </span>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-4 bg-primary/5 border-primary/20">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-400">Platform Cost</span>
                            <span className="text-white">Free</span>
                        </div>
                        <div className="flex justify-between items-center text-sm mt-2">
                            <span className="text-gray-400">Potential Earnings</span>
                            <span className="text-green-400 font-bold">
                                {data.isPaid ? `${((data.price || 0) * 0.9).toFixed(2)} / sale` : "Community Contribution"}
                            </span>
                        </div>
                    </Card>

                    <Button
                        onClick={onPublish}
                        disabled={isPublishing}
                        className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12 text-lg"
                    >
                        {isPublishing ? "Publishing..." : "Publish Now"}
                    </Button>
                </div>
            </div>
        </div>
    )
}
