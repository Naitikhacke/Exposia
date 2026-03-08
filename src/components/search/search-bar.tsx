"use client";

import { Search, X, Loader2, User, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { searchGlobal, SearchResult } from "@/actions/search";
import Link from "next/link";
import { useDebounce } from "@/lib/hooks/use-debounce"; // Assuming this exists or I'll implement inside

export function SearchBar({ className, variant = "default" }: { className?: string; variant?: "default" | "minimal" }) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Debounce logic inside component if hook doesn't exist
    const [debouncedQuery, setDebouncedQuery] = useState(query);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedQuery(query), 300);
        return () => clearTimeout(handler);
    }, [query]);

    useEffect(() => {
        const fetchResults = async () => {
            if (!debouncedQuery.trim()) {
                setResults([]);
                setIsOpen(false);
                return;
            }

            setIsLoading(true);
            try {
                const data = await searchGlobal(debouncedQuery);
                setResults(data);
                setIsOpen(true);
            } catch (error) {
                console.error("Search failed", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchResults();
    }, [debouncedQuery]);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleClear = () => {
        setQuery("");
        setResults([]);
        setIsOpen(false);
    };

    return (
        <div ref={containerRef} className={cn("relative w-full max-w-md", className)}>
            <div
                className={cn(
                    "flex items-center transition-colors w-full",
                    variant === "default" && "glass rounded-full px-4 py-2 border border-white/5 focus-within:border-primary/50",
                    variant === "minimal" && "bg-transparent border-b border-white/10"
                )}
            >
                <Search className="w-4 h-4 text-gray-400 mr-3 shrink-0" />
                <input
                    type="text"
                    placeholder="Search creators, projects..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => { if (results.length > 0) setIsOpen(true); }}
                    className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-600 w-full"
                />
                {isLoading ? (
                    <Loader2 className="w-4 h-4 text-primary animate-spin ml-2" />
                ) : query ? (
                    <button onClick={handleClear} className="ml-2 text-gray-400 hover:text-white">
                        <X className="w-4 h-4" />
                    </button>
                ) : null}
            </div>

            {/* Dropdown Results */}
            {isOpen && (query.trim().length > 0) && (
                <div className="absolute top-full mt-2 w-full bg-[#111] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                    {results.length === 0 && !isLoading ? (
                        <div className="p-4 text-center text-gray-500 text-sm">
                            No results found.
                        </div>
                    ) : (
                        <div className="max-h-[60vh] overflow-y-auto py-2">
                            {results.map((result) => (
                                <Link
                                    key={`${result.type}-${result.id}`}
                                    href={result.type === 'project' ? `/project/${result.id}` : `/profile/${result.id}`}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                                >
                                    {/* Avatar / Thumbnail */}
                                    <div className="w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                                        {result.imageUrl ? (
                                            <img src={result.imageUrl} alt={result.title} className="w-full h-full object-cover" />
                                        ) : (
                                            result.type === 'user' ? <User className="w-5 h-5 text-gray-400" /> : <FileText className="w-5 h-5 text-gray-400" />
                                        )}
                                    </div>

                                    {/* Text Info */}
                                    <div className="flex-1 overflow-hidden">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-semibold text-white truncate">{result.title}</p>
                                            {result.type === 'user' && (
                                                <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded font-bold">
                                                    CREATOR
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-400 truncate">{result.subtitle}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
