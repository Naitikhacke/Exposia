"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black/20 backdrop-blur-lg pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link href="/" className="text-2xl font-bold tracking-tighter">
                            EXPOSIA<span className="text-primary">.</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            The premier platform for creative professionals to showcase, connect, and sell. Join the future of digital art.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={Twitter} href="#" />
                            <SocialIcon icon={Instagram} href="#" />
                            <SocialIcon icon={Youtube} href="#" />
                            <SocialIcon icon={Facebook} href="#" />
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-6">Platform</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/explore" className="hover:text-primary transition-colors">Explore</Link></li>
                            <li><Link href="/marketplace" className="hover:text-primary transition-colors">Marketplace</Link></li>
                            <li><Link href="/exhibition" className="hover:text-primary transition-colors">Exhibition Mode</Link></li>
                            <li><Link href="/creators" className="hover:text-primary transition-colors">Top Creators</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-6">Support</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="/guidelines" className="hover:text-primary transition-colors">Community Guidelines</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-6">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest features and drops.</p>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-white/5 border border-white/10 rounded-md py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
                                />
                            </div>
                            <Button size="sm" variant="neon">Subscribe</Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© 2025 Exposia Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <span>Made for Creatives</span>
                        <span>•</span>
                        <span>No AI Training</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon: Icon, href }: { icon: any, href: string }) {
    return (
        <Link href={href} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110 border border-transparent hover:border-primary/30">
            <Icon className="w-5 h-5" />
        </Link>
    );
}
