"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { becomeCreator } from "@/actions/creator";
import { Rocket } from "lucide-react";
import { motion } from "framer-motion";

export function BecomeCreator() {
    const [loading, setLoading] = useState(false);

    const handleUpgrade = async () => {
        setLoading(true);
        try {
            await becomeCreator();
            // Layout should auto-refresh due to revalidatePath in action
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6 max-w-lg p-10 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md"
            >
                <div className="mx-auto w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <Rocket className="w-10 h-10 text-blue-400" />
                </div>

                <h1 className="text-3xl font-bold text-white">Become a Creator</h1>
                <p className="text-gray-400 text-lg">
                    Join thousands of artists selling their 3D models, textures, and digital assets on Exposia.
                    Start earning today.
                </p>

                <div className="grid grid-cols-2 gap-4 text-left py-4">
                    <div className="space-y-2">
                        <div className="h-2 w-2 bg-green-400 rounded-full inline-block mr-2" />
                        <span className="text-gray-300">Fast Payouts</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-2 bg-green-400 rounded-full inline-block mr-2" />
                        <span className="text-gray-300">Global Audience</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-2 bg-green-400 rounded-full inline-block mr-2" />
                        <span className="text-gray-300">Secure Storage</span>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-2 bg-green-400 rounded-full inline-block mr-2" />
                        <span className="text-gray-300">Detailed Analytics</span>
                    </div>
                </div>

                <Button
                    size="lg"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-12"
                    onClick={handleUpgrade}
                    disabled={loading}
                >
                    {loading ? "Upgrading..." : "Activate Creator Account"}
                </Button>
            </motion.div>
        </div>
    );
}
