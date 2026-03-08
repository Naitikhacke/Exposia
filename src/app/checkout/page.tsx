"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getItemDetails, processPurchase } from "@/actions/marketplace"
import { Navbar } from "@/components/layout/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Download, CheckCircle, AlertCircle } from "lucide-react"

export default function CheckoutPage() {
    const searchParams = useSearchParams()
    const itemId = searchParams.get("itemId")

    const [item, setItem] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [processing, setProcessing] = useState(false)
    const [purchased, setPurchased] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (!itemId) return
        getItemDetails(itemId).then(data => {
            setItem(data)
            setLoading(false)
        })
    }, [itemId])

    const handlePayment = async () => {
        setProcessing(true)
        setError("")
        try {
            const result = await processPurchase(itemId!)
            if (result.success) {
                setPurchased(true)
                if (result.message === "Already purchased") {
                    // Handle specifically if needed, but for now just show success state
                }
            } else {
                setError(result.error || "Payment failed")
            }
        } catch (err) {
            setError("An unexpected error occurred")
        } finally {
            setProcessing(false)
        }
    }

    if (!itemId) return <div className="text-white pt-24 text-center">Invalid Item</div>
    if (loading) return <div className="text-white pt-24 text-center">Loading...</div>
    if (!item) return <div className="text-white pt-24 text-center">Item not found</div>

    const platformFee = (item.price || 0) * 0.05
    const total = (item.price || 0) + platformFee

    return (
        <main className="min-h-screen bg-black text-white">
            <Navbar />

            <div className="container mx-auto px-4 pt-32 max-w-2xl">
                <Card className="p-8 bg-zinc-900 border-white/10">
                    <h1 className="text-3xl font-bold mb-8">Checkout</h1>

                    {purchased ? (
                        <div className="text-center py-12 space-y-6">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                                <CheckCircle className="w-10 h-10 text-green-500" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
                                <p className="text-gray-400">You now have access to this asset.</p>
                            </div>

                            <a
                                href="/marketplace"
                            >
                                <Button className="bg-primary text-black font-bold h-12 px-8">
                                    Browse More
                                </Button>
                            </a>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="w-24 h-24 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                                    {/* Preview Image/Thumbnail */}
                                    <img
                                        src={item.previewUrl || "/placeholder-preview.jpg"}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">{item.title}</h3>
                                    <p className="text-gray-400">by {item.creator?.firstName || "Unknown Creator"}</p>
                                    <div className="mt-2 text-primary text-sm font-medium uppercase tracking-wider">
                                        {item.assetType.replace('_', ' ')}
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-6 space-y-3">
                                <div className="flex justify-between text-gray-400">
                                    <span>Item Price</span>
                                    <span>${(item.price || 0).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Platform Fee (5%)</span>
                                    <span>${platformFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold text-white pt-4 border-t border-white/10 mt-4">
                                    <span>Total Payable</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex items-center gap-3 text-red-400">
                                    <AlertCircle className="w-5 h-5" />
                                    {error}
                                </div>
                            )}

                            <Button
                                className="w-full h-14 text-lg font-bold bg-primary text-black hover:bg-primary/90"
                                onClick={handlePayment}
                                disabled={processing}
                            >
                                {processing ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    `Pay $${total.toFixed(2)}`
                                )}
                            </Button>

                            <p className="text-xs text-center text-gray-500">
                                This is a simulated payment. No real money will be charged.
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </main>
    )
}
