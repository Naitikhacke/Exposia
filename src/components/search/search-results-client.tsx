"use client";

import { SearchResult } from "@/actions/search";
import { Card } from "@/components/ui/card";
import { FileText, User } from "lucide-react";
import Link from "next/link";

interface SearchResultsClientProps {
    results: SearchResult[];
}

export function SearchResultsClient({ results }: SearchResultsClientProps) {
    if (results.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                <p>No results found. Try a different search term.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((result) => (
                <Link
                    key={`${result.type}-${result.id}`}
                    href={result.type === 'project' ? `/project/${result.id}` : `/profile/${result.id}`}
                >
                    <Card className="p-4 bg-white/5 border-white/10 hover:border-primary/50 transition-colors cursor-pointer group flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-black/50 flex items-center justify-center shrink-0 border border-white/5">
                            {result.imageUrl ? (
                                <img src={result.imageUrl} alt={result.title} className="w-full h-full object-cover rounded-lg" />
                            ) : (
                                result.type === 'user' ? <User className="w-6 h-6 text-gray-400" /> : <FileText className="w-6 h-6 text-gray-400" />
                            )}
                        </div>
                        <div className="overflow-hidden">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-white truncate group-hover:text-primary transition-colors">{result.title}</h3>
                                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-gray-400">
                                    {result.meta}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 truncate">{result.subtitle}</p>
                        </div>
                    </Card>
                </Link>
            ))}
        </div>
    );
}
