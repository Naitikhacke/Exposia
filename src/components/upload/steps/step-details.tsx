"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Card } from "@/components/ui/card"
import { DollarSign, Info } from "lucide-react"
import { UploadState } from "@/components/upload/upload-wizard"
import { useEffect, useState } from "react"

interface StepDetailsProps {
    data: UploadState
    onChange: (data: Partial<UploadState>) => void
}

const PLATFORM_FEE_PERCENT = 0.10 // 10%

export function StepDetails({ data, onChange }: StepDetailsProps) {
    const [price, setPrice] = useState(data.price || 0)

    useEffect(() => {
        onChange({ price })
    }, [price, onChange])

    const platformFee = price * PLATFORM_FEE_PERCENT
    const creatorEarnings = price - platformFee

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Project Details</h2>
                <p className="text-gray-400">Tell us about your masterpiece.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label className="text-gray-300">Title</Label>
                    <Input
                        placeholder="e.g. Cyberpunk Street Scene"
                        value={data.title}
                        onChange={(e) => onChange({ title: e.target.value })}
                        className="bg-white/5 border-white/10"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-gray-300">Description</Label>
                    <Textarea
                        placeholder="Describe your asset..."
                        value={data.description}
                        onChange={(e) => onChange({ description: e.target.value })}
                        className="bg-white/5 border-white/10 min-h-[120px]"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-gray-300">Category</Label>
                        <select
                            className="w-full h-10 px-3 rounded-md bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                            value={data.category}
                            onChange={(e) => onChange({ category: e.target.value })}
                        >
                            <option value="">Select Category</option>
                            <option value="characters">Characters</option>
                            <option value="environment">Environment</option>
                            <option value="props">Props</option>
                            <option value="ui_ux">UI/UX</option>
                            <option value="textures">Textures</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-gray-300">Tags</Label>
                        <Input
                            placeholder="comma, separated, tags"
                            value={data.tags}
                            onChange={(e) => onChange({ tags: e.target.value })}
                            className="bg-white/5 border-white/10"
                        />
                    </div>
                </div>

                {/* Pricing Section */}
                <Card className={`p-6 border-white/10 transition-colors ${data.isPaid ? 'bg-primary/5 border-primary/30' : 'bg-black/40'}`}>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Pricing</h3>
                            <p className="text-sm text-gray-400">Set this item as paid content.</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label className="text-white font-medium">{data.isPaid ? "Paid" : "Free"}</Label>
                            {/* Simple Toggle - assuming we might verify Switch component existence, using checkbox style custom switch if needed, or simple checkbox input */}
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.isPaid}
                                    onChange={(e) => onChange({ isPaid: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>

                    {data.isPaid && (
                        <div className="space-y-4 animate-in slide-in-from-top-2">
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                                <Input
                                    type="number"
                                    min="0.99"
                                    step="0.01"
                                    value={price}
                                    placeholder="Your Price"
                                    onChange={(e) => setPrice(parseFloat(e.target.value))}
                                    className="pl-10 bg-black/20 border-white/10 text-xl font-bold"
                                />
                                <p className="text-xs text-gray-500 mt-1 ml-1">The amount you receive.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm pt-2 border-t border-white/5">
                                <div className="flex flex-col">
                                    <span className="text-gray-400">Platform Fee (5%)</span>
                                    <span className="text-yellow-400 font-mono">+${(price * 0.05).toFixed(2)}</span>
                                </div>
                                <div className="flex flex-col text-right">
                                    <span className="text-gray-400">Buyer Pays</span>
                                    <span className="text-white font-mono text-lg font-bold">${(price * 1.05).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
