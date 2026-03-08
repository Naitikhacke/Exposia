"use client";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { SearchBar } from "@/components/search/search-bar";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-black text-white flex">
            <DashboardSidebar />

            <main className="flex-1 ml-64 relative">
                {/* Top Header */}
                <header className="h-20 border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-30 px-8 flex items-center justify-between">
                    <div className="w-96">
                        <SearchBar />
                    </div>

                    <div className="flex items-center gap-6">
                        <Button size="icon" variant="ghost" className="relative text-gray-400 hover:text-white hover:bg-white/5 rounded-full">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                        </Button>

                        <Link href="/profile" className="flex items-center gap-3 pl-6 border-l border-white/5 hover:opacity-80 transition-opacity">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-white">Alex Rivera</p>
                                <p className="text-xs text-primary">Pro Artist</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-[1px]">
                                <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop"
                                        alt="User"
                                        className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                                    />
                                </div>
                            </div>
                        </Link>
                    </div>
                </header>

                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
