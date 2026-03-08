"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, Check } from "lucide-react";
import { toggleFollow } from "@/actions/profile";

interface FollowButtonProps {
    targetUserId: string;
    isFollowing: boolean;
}

export function FollowButton({ targetUserId, isFollowing: initialIsFollowing }: FollowButtonProps) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [loading, setLoading] = useState(false);

    const handleToggle = async () => {
        setLoading(true);
        // Optimistic update
        setIsFollowing(!isFollowing);

        const result = await toggleFollow(targetUserId);

        if (result?.error) {
            // Revert if failed
            setIsFollowing(initialIsFollowing);
            console.error(result.error);
        }
        setLoading(false);
    };

    return (
        <Button
            variant={isFollowing ? "outline" : "default"}
            className={`gap-2 ${isFollowing ? "border-white/10 text-white hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/50" : "bg-primary text-black hover:bg-primary/90 border-0"}`}
            onClick={handleToggle}
            disabled={loading}
        >
            {isFollowing ? (
                <>
                    <Check className="w-4 h-4" />
                    Following
                </>
            ) : (
                <>
                    <UserPlus className="w-4 h-4" />
                    Follow
                </>
            )}
        </Button>
    );
}
