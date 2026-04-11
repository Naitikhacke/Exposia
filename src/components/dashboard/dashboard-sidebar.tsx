"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Upload, FolderOpen, BarChart2, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Upload", href: "/dashboard/upload", icon: Upload },
    { name: "Projects", href: "/dashboard/projects", icon: FolderOpen },
    { name: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 bg-[#05050a] border-r border-white/5 flex flex-col z-40">
            <div className="p-6 border-b border-white/5">
                <Link href="/" className="flex items-center gap-2 group relative">
                    <img src="/logo.png" alt="Exposia Logo" className="w-8 h-8 shrink-0" />
                    <span className="text-2xl font-bold tracking-tighter relative z-10 text-white">EXPOSIA</span>
                    <span className="text-primary group-hover:text-white transition-colors duration-300">.</span>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                                isActive
                                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-gray-500 group-hover:text-white")} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 w-full transition-all duration-300 group">
                    <LogOut className="w-5 h-5 group-hover:text-red-500" />
                    <span className="font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
}
