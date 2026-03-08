"use client";

import { Navbar } from "@/components/layout/navbar";
import { ProductCard } from "@/components/features/marketplace/product-card";
import { Button } from "@/components/ui/button";
import { Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { getMarketplaceItems } from "@/actions/marketplace";

// Type definition matching the ProductCard expectation roughly or what we map to
interface CustomItem {
    id: string; // Changed from number to string to match UUID
    title: string;
    creator: string;
    price: number;
    rating: number;
    totalRatingsCount: number;
    myRating: number;
    image: string;
    category: string;
    assetType: string;
    isPurchased: boolean;
}

export default function MarketplacePage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [items, setItems] = useState<CustomItem[]>([]);
    const [loading, setLoading] = useState(true);

    const categories = ["All", "3D Models", "Textures", "UI Kits", "Shaders", "Plugins", "Visual Art", "Motion & Video"];

    useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            try {
                const data = await getMarketplaceItems(sortBy);
                // Map DB items to UI items
                const mapped = data.map((item: any) => ({
                    id: item.id,
                    title: item.title,
                    creator: item.creator ? (item.creator.firstName || item.creator.email || "Unknown") : "Unknown",
                    price: item.price || 0,
                    rating: item.averageRating || 0,
                    totalRatingsCount: item.totalRatingsCount || 0,
                    myRating: item.myRating || 0,
                    image: item.previewUrl || "/placeholder-preview.jpg", // Ensure path is correct
                    category: item.category || "Uncategorized",
                    assetType: item.assetType,
                    isPurchased: item.isPurchased
                }));
                setItems(mapped);
            } catch (err) {
                console.error("Failed to fetch items", err);
            } finally {
                setLoading(false);
            }
        };
        fetchItems();
    }, [sortBy]);

    const filteredProducts = items.filter(p => {
        const matchesCategory = activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase();
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <div className="pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center gap-3">
                            Marketplace <ShoppingBag className="w-8 h-8 text-primary" />
                        </h1>
                        <p className="text-gray-400 max-w-xl text-lg">
                            Premium digital assets for your next creative project.
                        </p>
                    </div>

                    <a href="/upload">
                        <Button variant="neon" className="h-12 px-8 text-lg shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                            Sell Your Assets
                        </Button>
                    </a>
                </div>

                {/* Featured Banner (Static for now, could be dynamic) */}
                <div className="relative rounded-2xl overflow-hidden mb-16 border border-white/10 group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 mix-blend-overlay" />
                    <img
                        src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop"
                        alt="Featured"
                        className="w-full h-64 md:h-80 object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-8 md:p-12">
                        <div className="max-w-2xl">
                            <span className="inline-block px-3 py-1 rounded-full bg-primary text-black font-bold text-xs mb-4">FEATURED BUNDLE</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">The Ultimate Cyberpunk Collection</h2>
                            <p className="text-gray-300 mb-6">Get over 500+ assets including 3D models, textures, and sound effects.</p>
                            <Button className="bg-white text-black hover:bg-gray-200">View Bundle</Button>
                        </div>
                    </div>
                </div>

                {/* Search & Categories & Sort */}
                <div className="sticky top-20 z-20 bg-black/80 backdrop-blur-xl py-4 -mx-4 px-4 border-b border-white/5 space-y-4 md:space-y-0">
                    <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
                        {/* Search */}
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search assets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:border-primary/50 focus:outline-none transition-colors"
                            />
                        </div>

                        {/* Sort Controls */}
                        <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
                            {['newest', 'rating', 'count'].map((sort) => (
                                <button
                                    key={sort}
                                    onClick={() => setSortBy(sort)}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${sortBy === sort ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
                                >
                                    {sort === 'newest' && 'Newest'}
                                    {sort === 'rating' && 'Highest Rated'}
                                    {sort === 'count' && 'Most Popular'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar pt-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeCategory === cat
                                    ? "bg-white text-black"
                                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="text-center text-gray-500 py-20">Loading assets...</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product as any} />
                            ))
                        ) : (
                            <div className="col-span-full text-center text-gray-500 py-20">
                                No items found in this category.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}

