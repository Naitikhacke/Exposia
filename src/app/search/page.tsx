import { searchGlobal } from "@/actions/search";
import { SearchResultsClient } from "@/components/search/search-results-client";
import { SearchBar } from "@/components/search/search-bar";

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q: string }>;
}) {
    const params = await searchParams;
    const query = params.q || "";

    const results = await searchGlobal(query);

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex flex-col gap-4">
                    <h1 className="text-3xl font-bold">Search</h1>
                    <SearchBar className="max-w-full" />
                </div>

                <div className="space-y-4">
                    {query && (
                        <p className="text-gray-400 text-sm">
                            Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
                        </p>
                    )}

                    <SearchResultsClient results={results} />
                </div>
            </div>
        </div>
    );
}
