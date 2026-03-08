"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/ui/star-rating";

interface Product {
    id: string | number;
    title: string;
    creator: string;
    price: number;
    rating: number; // This is average Rating
    totalRatingsCount?: number;
    myRating?: number;
    image: string;
    category: string;
    isPurchased?: boolean;
}

interface ProductCardProps {
    product: Product;
}

import { getDownloadUrl, rateItem } from "@/actions/marketplace";
import { useState } from "react";

export function ProductCard({ product }: ProductCardProps) {
    const [userRating, setUserRating] = useState(product.myRating || 0);
    const [avgRating, setAvgRating] = useState(product.rating || 0);
    const [count, setCount] = useState(product.totalRatingsCount || 0);
    const [isRating, setIsRating] = useState(false);

    // If user has rated, show their rating stars. Otherwise show average.
    // Actually, usually stars show Average, and there is a "Your Rating" section.
    // But per requirements: "If user already rated, pre-fill stars with their rating"
    // So we use userRating if > 0, else avgRating.
    const displayStars = userRating > 0 ? userRating : avgRating;

    const handleDownload = async () => {
        const result = await getDownloadUrl(String(product.id));
        if (result.url) {
            window.open(result.url, "_blank");
        } else {
            alert("Error generating download link");
        }
    };

    const handleRate = async (value: number) => {
        setIsRating(true);
        // Optimistic update
        setUserRating(value);

        const result = await rateItem(String(product.id), value);

        if (result.success) {
            setAvgRating(result.averageRating || avgRating);
            setCount(result.totalRatingsCount || count);
        } else {
            alert(result.error || "Failed to rate");
            // Revert on failure could be added here
        }
        setIsRating(false);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-colors duration-300"
        >
            {/* Image */}
            <div
                className="aspect-[4/3] overflow-hidden relative"
                onContextMenu={(e) => e.preventDefault()} // Prevent right-click
            >
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none select-none"
                    draggable="false"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs font-bold text-white border border-white/10">
                    {product.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-white text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                            {product.title}
                        </h3>
                        <p className="text-xs text-gray-400">by {product.creator}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <StarRating
                        value={displayStars}
                        onChange={handleRate}
                        size="sm"
                    />
                    <span className="text-xs text-gray-400">
                        {avgRating.toFixed(1)} ({count})
                    </span>
                </div>

                <div className="flex items-center justify-between mt-2">
                    <div className="text-xl font-bold text-white">
                        {product.price > 0 ? `$${product.price}` : "Free"}
                    </div>

                    <div className="flex gap-2">
                        {product.isPurchased || product.price === 0 ? (
                            <Button
                                size="sm"
                                className="h-8 px-3 gap-2 text-xs bg-green-500 hover:bg-green-600 text-white"
                                onClick={handleDownload}
                            >
                                <Download className="w-3 h-3" />
                                Download
                            </Button>
                        ) : (
                            <Button
                                size="sm"
                                variant="neon"
                                className="h-8 px-3 gap-2 text-xs"
                                onClick={() => window.location.href = `/checkout?itemId=${product.id}`}
                            >
                                <ShoppingCart className="w-3 h-3" />
                                Buy
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
