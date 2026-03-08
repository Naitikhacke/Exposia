"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Image as ImageIcon, LayoutGrid, FileText, Settings, User, LogOut } from "lucide-react";
import Link from "next/link";
import { logoutUser } from "@/actions/auth";

interface LeftSidebarProps {
    user?: {
        id: string;
        firstName: string;
        lastName: string;
        role?: string | null;
        field?: string | null;
        _count?: {
            followedBy: number;
            following: number;
            projects: number;
        };
    } | null;
}

export function LeftSidebar({ user }: LeftSidebarProps) {
    const stats = user?._count || { followedBy: 0, projects: 0, following: 0 };

    return (
        <aside className="hidden lg:block w-80 fixed left-0 top-16 bottom-0 p-6 overflow-y-auto border-r border-white/5 bg-black/50 backdrop-blur-sm z-40">
            <div className="space-y-8">
                {/* Profile Card */}
                <div className="glass rounded-2xl p-6 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                        <div className="w-24 h-24 mx-auto rounded-full p-[2px] bg-gradient-to-br from-primary to-secondary mb-4">
                            <div className="w-full h-full rounded-full overflow-hidden border-2 border-black">
                                <img
                                    src="https://github.com/shadcn.png"
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1">{user ? `${user.firstName} ${user.lastName}` : "Guest User"}</h3>
                        <p className="text-sm text-primary mb-4">{user?.field || user?.role || "Creator"}</p>

                        <div className="flex justify-center gap-6 mb-6 text-sm">
                            <div className="text-center">
                                <p className="font-bold text-white">{stats.followedBy}</p>
                                <p className="text-xs text-gray-400">Followers</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-white">{stats.projects}</p>
                                <p className="text-xs text-gray-400">Posts</p>
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-white">{stats.following}</p>
                                <p className="text-xs text-gray-400">Following</p>
                            </div>
                        </div>

                        <Link href={user ? `/profile/${user.id}` : "/profile"}>
                            <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 hover:text-primary hover:border-primary transition-all">
                                View Profile
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">Quick Actions</p>

                    <Link href="/upload" className="block">
                        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5 gap-3">
                            <ImageIcon className="w-5 h-5 text-primary" />
                            Upload New Work
                        </Button>
                    </Link>

                    <Link href={user ? `/profile/${user.id}` : "/profile"} className="block">
                        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5 gap-3">
                            <LayoutGrid className="w-5 h-5 text-secondary" />
                            My Portfolio
                        </Button>
                    </Link>

                    <Link href="/projects" className="block">
                        <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5 gap-3">
                            <FileText className="w-5 h-5 text-pink-500" />
                            Drafts & Projects
                        </Button>
                    </Link>
                </div>

                {/* Settings & More */}
                <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">Settings</p>

                    <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5 gap-3">
                        <User className="w-5 h-5" />
                        Account
                    </Button>

                    <Button variant="ghost" className="w-full justify-start text-gray-300 hover:text-white hover:bg-white/5 gap-3">
                        <Settings className="w-5 h-5" />
                        Preferences
                    </Button>

                    <form action={logoutUser}>
                        <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10 gap-3">
                            <LogOut className="w-5 h-5" />
                            Log Out
                        </Button>
                    </form>
                </div>
            </div>
        </aside>
    );
}
