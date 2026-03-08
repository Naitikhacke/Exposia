"use client";
"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Bell, Plus, User, LogOut } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { UploadModal } from "@/components/features/upload/upload-modal";
import { logoutUser } from "@/actions/auth";

import { SearchBar } from "@/components/search/search-bar";
import { NotificationBell } from "@/components/notifications/notification-bell";

interface NavbarProps {
    user?: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
    } | null;
}

export function Navbar({ user }: NavbarProps) {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const pathname = usePathname();

    const isLoggedIn = !!user;

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 20);
    });

    const handleLogout = async () => {
        await logoutUser();
    };

    const navLinks = isLoggedIn ? [
        { name: "Feed", href: "/" },
        { name: "Explore", href: "/explore" },
        { name: "Marketplace", href: "/marketplace" },
        { name: "Exhibition", href: "/exhibition" },
    ] : [
        { name: "Features", href: "/#features" },
        { name: "How it Works", href: "/#how-it-works" },
        { name: "Trending", href: "/#trending" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-500 ${isScrolled || isLoggedIn ? "glass-strong border-b border-white/5" : "bg-transparent border-transparent py-2"
                    } flex items-center justify-between px-4 md:px-6 lg:px-8`}
            >
                <div className="flex items-center gap-8 lg:gap-12">
                    <Link href="/" className="text-2xl font-bold tracking-tighter group relative flex items-center">
                        <span className="relative z-10">EXPOSIA</span>
                        <span className="text-primary group-hover:text-white transition-colors duration-300">.</span>
                        <span className="absolute -inset-2 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`hover:text-primary transition-colors relative group overflow-hidden ${pathname === link.href ? "text-white" : ""}`}
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary transform transition-transform duration-300 ${pathname === link.href ? "translate-x-0" : "-translate-x-full group-hover:translate-x-0"}`} />
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6">
                    {isLoggedIn && (
                        <div className="hidden md:block w-64">
                            <SearchBar variant="default" className="w-full" />
                        </div>
                    )}

                    <div className="hidden md:flex items-center gap-4">
                        {isLoggedIn ? (
                            <>
                                <Button
                                    variant="neon"
                                    size="sm"
                                    className="h-9 px-4 gap-2"
                                    onClick={() => setIsUploadOpen(true)}
                                >
                                    <Plus className="w-4 h-4" />
                                    <span className="hidden lg:inline">Create</span>
                                </Button>

                                <NotificationBell />

                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary p-[1px] overflow-hidden"
                                    >
                                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                                            <img src="https://github.com/shadcn.png" alt="User" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isProfileOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                className="absolute right-0 top-full mt-2 w-56 glass-strong rounded-xl border border-white/10 overflow-hidden shadow-2xl"
                                            >
                                                <div className="p-4 border-b border-white/5">
                                                    <p className="text-sm font-medium text-white">{user?.firstName} {user?.lastName}</p>
                                                    <p className="text-xs text-gray-400">{user?.email}</p>
                                                </div>
                                                <div className="p-2">
                                                    <Link href={user ? `/profile/${(user as any).id}` : "/profile"} className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                                        <User className="w-4 h-4" />
                                                        Profile
                                                    </Link>
                                                    <button
                                                        onClick={handleLogout}
                                                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                                                    >
                                                        <LogOut className="w-4 h-4" />
                                                        Log Out
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/5">
                                        Log In
                                    </Button>
                                </Link>
                                <Link href="/signup">
                                    <Button variant="neon" size="sm" className="px-6">
                                        Sign Up
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="md:hidden text-white hover:text-primary transition-colors p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col gap-8 text-2xl font-medium text-gray-300">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block hover:text-primary hover:pl-4 transition-all duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <hr className="border-white/10" />
                            <div className="flex flex-col gap-4 mt-4">
                                {isLoggedIn ? (
                                    <>
                                        <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="ghost" className="w-full justify-start text-xl h-12 gap-3">
                                                <User className="w-5 h-5" /> Profile
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="neon"
                                            className="w-full text-xl h-12 gap-3"
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                setIsUploadOpen(true);
                                            }}
                                        >
                                            <Plus className="w-5 h-5" /> Create Post
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start text-xl h-12 gap-3 text-red-400 hover:text-red-300"
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                handleLogout();
                                            }}
                                        >
                                            <LogOut className="w-5 h-5" /> Log Out
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="ghost" className="w-full justify-start text-xl h-12">Log In</Button>
                                        </Link>
                                        <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="neon" className="w-full text-xl h-12">Sign Up</Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Upload Modal */}
            <UploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
        </>
    );
}
