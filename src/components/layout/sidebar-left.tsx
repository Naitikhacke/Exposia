"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Image as ImageIcon, LayoutGrid, FileText, Settings, User, LogOut, Users, UserPlus, ShieldCheck } from "lucide-react";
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
    const stats = user?._count || { followedBy: 0, projects: 0, following: 0, items: 0 };
    const totalPosts = stats.projects + (stats as any).items || 0;

    return (
        <aside className="w-full h-full">
            <div className="space-y-8">
                {/* Profile Card */}
                <div className="glass rounded-2xl p-6 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                        <div className="w-28 h-28 mx-auto rounded-full p-[2px] bg-gradient-to-br from-primary to-secondary mb-4">
                            <div className="w-full h-full rounded-full overflow-hidden border-2 border-background">
                                <img
                                    src={user ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}` : "https://github.com/shadcn.png"}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 mb-1">
                            <h3 className="text-lg font-bold text-white">{user ? `${user.firstName} ${user.lastName}` : "Guest User"}</h3>
                            <div className="flex items-center justify-center bg-primary/20 text-primary px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider">
                                <ShieldCheck className="w-3 h-3 mr-1" />
                                PRO
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                                {user?.field || user?.role || "Creator"}
                            </span>
                        </div>

                        <div className="flex justify-center gap-4 mb-8 text-sm w-full border-t border-b border-border/50 py-4 mt-6">
                            <div className="text-center flex-1 flex flex-col items-center">
                                <Users className="w-4 h-4 text-gray-400 mb-1" />
                                <p className="font-bold text-white text-lg">{stats.followedBy}</p>
                                <p className="text-[10px] sm:text-[11px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">Followers</p>
                            </div>
                            <div className="w-[1px] bg-border/50" />
                            <div className="text-center flex-1 flex flex-col items-center">
                                <ImageIcon className="w-4 h-4 text-gray-400 mb-1" />
                                <p className="font-bold text-white text-lg">{totalPosts}</p>
                                <p className="text-[10px] sm:text-[11px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">Posts</p>
                            </div>
                            <div className="w-[1px] bg-border/50" />
                            <div className="text-center flex-1 flex flex-col items-center">
                                <UserPlus className="w-4 h-4 text-gray-400 mb-1" />
                                <p className="font-bold text-white text-lg">{stats.following}</p>
                                <p className="text-[10px] sm:text-[11px] font-medium text-muted-foreground uppercase tracking-widest mt-0.5">Following</p>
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
