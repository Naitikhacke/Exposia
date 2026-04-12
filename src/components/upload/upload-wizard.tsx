"use client"

import { useState } from "react"
import { StepType } from "./steps/step-type"
import { StepFile } from "./steps/step-file"
import { StepDetails } from "./steps/step-details"
import { StepPreview } from "./steps/step-preview"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { createItem } from "@/actions/marketplace"
import { useRouter } from "next/navigation"
import { supabaseClient } from "@/lib/supabaseClient"

export interface UploadState {
    assetType: string
    assetFile?: File
    previewFile?: File
    title: string
    description: string
    category: string
    tags: string
    isPaid: boolean
    price: number
    status: string
}

const INITIAL_STATE: UploadState = {
    assetType: "",
    title: "",
    description: "",
    category: "",
    tags: "",
    isPaid: false,
    price: 0,
    status: "published"
}

export default function UploadWizard() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [data, setData] = useState<UploadState>(INITIAL_STATE)
    const [isPublishing, setIsPublishing] = useState(false)

    const updateData = (updates: Partial<UploadState>) => {
        setData(prev => ({ ...prev, ...updates }))
    }

    const nextStep = () => setStep(prev => prev + 1)
    const prevStep = () => setStep(prev => prev - 1)

    // Validation
    const canProceed = () => {
        if (step === 1) return !!data.assetType
        if (step === 2) return !!data.assetFile
        if (step === 3) return !!data.title && !!data.category
        return true
    }

    const handlePublish = async () => {
        setIsPublishing(true)

        try {
            let assetUrl = "";
            let previewUrl = "";
            const uniqueFolder = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

            if (data.assetFile) {
                const assetPath = `${uniqueFolder}/${data.assetFile.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
                const { error: assetError } = await supabaseClient.storage
                    .from('protected_assets')
                    .upload(assetPath, data.assetFile, { cacheControl: '3600', upsert: false });
                
                if (assetError) throw new Error("Failed to upload asset: " + assetError.message);
                
                // For protected assets, we just pass the path so we can generate signed URLs later
                assetUrl = assetPath; 
            }

            if (data.previewFile) {
                const previewPath = `${uniqueFolder}/preview_${data.previewFile.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
                const { error: previewError } = await supabaseClient.storage
                    .from('public_assets')
                    .upload(previewPath, data.previewFile, { cacheControl: '3600', upsert: false });
                
                if (previewError) throw new Error("Failed to upload preview: " + previewError.message);
                
                const { data: publicUrlData } = supabaseClient.storage
                    .from('public_assets')
                    .getPublicUrl(previewPath);
                    
                previewUrl = publicUrlData.publicUrl;
            }

            const formData = new FormData()
            formData.append("assetType", data.assetType)
            formData.append("assetUrl", assetUrl)
            formData.append("previewUrl", previewUrl)
            formData.append("title", data.title)
            formData.append("description", data.description)
            formData.append("category", data.category)
            formData.append("tags", data.tags)
            formData.append("isPaid", String(data.isPaid))
            formData.append("price", String(data.price))
            formData.append("status", data.status)

            const result = await createItem(formData)

            if (result.success) {
                router.push("/marketplace")
            } else {
                console.error("Upload failed", result.error)
                alert("Upload failed: " + result.error) // Basic error handling
            }
        } catch (err) {
            console.error(err)
            alert("An error occurred")
        } finally {
            setIsPublishing(false)
        }
    }

    return (
        <div className="min-h-screen bg-background text-white p-6">
            <div className="max-w-4xl mx-auto">
                {/* Progress Indicators */}
                <div className="flex justify-between mb-12 relative">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10 -translate-y-1/2" />
                    {[1, 2, 3, 4].map((s) => (
                        <div
                            key={s}
                            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${s <= step ? "bg-primary text-black" : "bg-gray-800 text-gray-500"
                                }`}
                        >
                            {s}
                        </div>
                    ))}
                </div>

                {/* Steps */}
                <div className="min-h-[400px]">
                    {step === 1 && (
                        <StepType
                            value={data.assetType}
                            onChange={(type) => updateData({ assetType: type })}
                            onNext={nextStep}
                        />
                    )}
                    {step === 2 && (
                        <StepFile
                            data={data}
                            onChange={updateData}
                        />
                    )}
                    {step === 3 && (
                        <StepDetails
                            data={data}
                            onChange={updateData}
                        />
                    )}
                    {step === 4 && (
                        <StepPreview
                            data={data}
                            onPublish={handlePublish}
                            isPublishing={isPublishing}
                        />
                    )}
                </div>

                {/* Navigation */}
                {step < 4 && (
                    <div className="flex justify-between mt-12">
                        <Button
                            variant="ghost"
                            onClick={prevStep}
                            disabled={step === 1}
                            className="text-gray-400 hover:text-white"
                        >
                            <ChevronLeft className="w-4 h-4 mr-2" /> Back
                        </Button>
                        <Button
                            onClick={nextStep}
                            disabled={!canProceed()}
                            className="bg-primary hover:bg-primary/90 text-black font-bold px-8"
                        >
                            Next <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                )}
                {step === 4 && (
                    <div className="flex justify-start mt-12">
                        <Button
                            variant="ghost"
                            onClick={prevStep}
                            className="text-gray-400 hover:text-white"
                        >
                            <ChevronLeft className="w-4 h-4 mr-2" /> Back to Edit
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
