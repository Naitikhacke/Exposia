"use client"

import { Card } from "@/components/ui/card"
import { Box, Image as ImageIcon, Film, PenTool, FileText } from "lucide-react"

interface StepTypeProps {
    value: string
    onChange: (value: string) => void
    onNext: () => void
}

export function StepType({ value, onChange, onNext }: StepTypeProps) {
    const types = [
        { id: "3d_model", label: "3D Model", icon: Box, desc: "GLB, OBJ, FBX (ZIP Supported)" },
        { id: "image", label: "Image", icon: ImageIcon, desc: "JPG, PNG, WEBP" },
        { id: "video", label: "Video", icon: Film, desc: "MP4, MOV" },
        { id: "design", label: "Design", icon: PenTool, desc: "PSD, AI, FIG" },
    ]

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">What are you uploading?</h2>
                <p className="text-gray-400">Choose the category that best describes your content.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {types.map((type) => (
                    <Card
                        key={type.id}
                        className={`p-6 cursor-pointer transition-all duration-200 hover:scale-[1.02] ${value === type.id
                            ? "bg-primary/20 border-primary"
                            : "bg-black/40 border-white/10 hover:border-white/30 hover:bg-white/5"
                            }`}
                        onClick={() => {
                            onChange(type.id)
                            // Optional: auto-advance or let them click next
                            // onNext() 
                        }}
                    >
                        <div className="flex flex-col items-center text-center space-y-4">
                            <type.icon className={`w-12 h-12 ${value === type.id ? "text-primary" : "text-gray-400"
                                }`} />
                            <div>
                                <h3 className={`font-bold mb-1 ${value === type.id ? "text-white" : "text-gray-200"
                                    }`}>{type.label}</h3>
                                <p className="text-xs text-gray-500">{type.desc}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
