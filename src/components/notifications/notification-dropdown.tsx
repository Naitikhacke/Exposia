"use client";

import { useEffect, useState } from "react";
import { fetchNotifications, markAllRead, markNotificationRead } from "@/actions/notifications";
import { Loader2, UserPlus, Heart, Bookmark, AlertCircle, Check, Bell } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";

interface Notification {
    id: string;
    type: string;
    isRead: boolean;
    createdAt: Date;
    actor: {
        id: string;
        firstName: string;
        lastName: string;
    };
    entityId?: string | null;
}

interface NotificationDropdownProps {
    onClose: () => void;
    onRead: () => void;
}

export function NotificationDropdown({ onClose, onRead }: NotificationDropdownProps) {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            const data = await fetchNotifications();
            setNotifications(data as unknown as Notification[]);
            setLoading(false);
        };
        load();
    }, []);

    const handleMarkRead = async (id: string, link?: string) => {
        await markNotificationRead(id);
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        onRead();
        if (link) {
            onClose();
        }
    };

    const handleMarkAllRead = async () => {
        await markAllRead();
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        onRead(); // Ideally should refresh full count
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'FOLLOW': return <UserPlus className="w-4 h-4 text-blue-400" />;
            case 'PROJECT_LIKE': return <Heart className="w-4 h-4 text-pink-500" />;
            case 'PROJECT_SAVE': return <Bookmark className="w-4 h-4 text-yellow-500" />;
            case 'EXHIBITION_SELECT': return <AlertCircle className="w-4 h-4 text-purple-500" />;
            default: return <Bell className="w-4 h-4 text-gray-400" />;
        }
    };

    const getText = (n: Notification) => {
        const name = `${n.actor.firstName} ${n.actor.lastName}`;
        switch (n.type) {
            case 'FOLLOW': return <span><span className="font-bold text-white">{name}</span> followed you</span>;
            case 'PROJECT_LIKE': return <span><span className="font-bold text-white">{name}</span> liked your project</span>;
            case 'PROJECT_SAVE': return <span><span className="font-bold text-white">{name}</span> saved your project</span>;
            default: return <span>New interaction from <span className="font-bold text-white">{name}</span></span>;
        }
    };

    const getLink = (n: Notification) => {
        switch (n.type) {
            case 'FOLLOW': return `/profile/${n.actor.id}`;
            case 'PROJECT_LIKE':
            case 'PROJECT_SAVE': return `/project/${n.entityId}`;
            default: return '#';
        }
    };

    return (
        <div className="bg-[#111] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[400px]">
            <div className="p-4 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#111] z-10">
                <h3 className="font-semibold text-white">Notifications</h3>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleMarkAllRead}
                    className="text-xs h-7 text-primary hover:text-primary/80"
                >
                    Mark all read
                </Button>
            </div>

            <div className="overflow-y-auto flex-1 custom-scrollbar">
                {loading ? (
                    <div className="p-8 flex justify-center">
                        <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 text-sm">
                        No notifications yet.
                    </div>
                ) : (
                    notifications.map((n) => (
                        <div
                            key={n.id}
                            onClick={() => !n.isRead && handleMarkRead(n.id)}
                            className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors relative group ${!n.isRead ? 'bg-white/[0.02]' : ''}`}
                        >
                            {!n.isRead && (
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full" />
                            )}
                            <Link
                                href={getLink(n)}
                                onClick={(e) => {
                                    handleMarkRead(n.id, getLink(n));
                                }}
                                className="flex gap-4 items-start pl-2"
                            >
                                <div className="mt-1 bg-white/10 p-2 rounded-full shrink-0">
                                    {getIcon(n.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm text-gray-300 leading-snug">
                                        {getText(n)}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
