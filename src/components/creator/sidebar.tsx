"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Upload, FolderOpen, DollarSign, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Overview", href: "/creator/dashboard", icon: LayoutDashboard },
    { name: "Upload Asset", href: "/creator/dashboard/upload", icon: Upload },
    { name: "My Assets", href: "/creator/dashboard/assets", icon: FolderOpen },
    { name: "Sales & Earnings", href: "/creator/dashboard/sales", icon: DollarSign },
    { name: "Settings", href: "/creator/dashboard/settings", icon: Settings },
];

export function CreatorSidebar() {
    const pathname = usePathname();

    return (
        <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-white/10 bg-black/50 px-6 pb-4 w-64 min-h-screen fixed left-0 top-0 pt-20 backdrop-blur-xl">
            <div className="flex h-16 shrink-0 items-center">
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="Exposia Logo" className="w-8 h-8 shrink-0" />
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        Creator Studio
                    </span>
                </div>
            </div>
            <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                    <li>
                        <ul role="list" className="-mx-2 space-y-1">
                            {navigation.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            pathname === item.href
                                                ? "bg-white/10 text-white"
                                                : "text-gray-400 hover:bg-white/5 hover:text-white",
                                            "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors"
                                        )}
                                    >
                                        <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                    <li className="mt-auto">
                        <Link
                            href="/"
                            className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-400 hover:bg-white/5 hover:text-white"
                        >
                            <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
                            Back to Exposia
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
