"use client";

import { Bell } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getUnreadCount } from "@/actions/notifications";
import { NotificationDropdown } from "./notification-dropdown";

export function NotificationBell() {
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Initial fetch and Polling
    useEffect(() => {
        const fetchCount = async () => {
            const count = await getUnreadCount();
            setUnreadCount(count);
        };

        fetchCount();
        const interval = setInterval(fetchCount, 15000); // Poll every 15s

        return () => clearInterval(interval);
    }, []);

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

    return (
        <div ref={containerRef} className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Notifications"
            >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse ring-2 ring-black" />
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 z-50">
                    <NotificationDropdown
                        onClose={() => setIsOpen(false)}
                        onRead={() => setUnreadCount(prev => Math.max(0, prev - 1))}
                    />
                </div>
            )}
        </div>
    );
}
