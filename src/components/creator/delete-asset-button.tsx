"use client";

import { deleteAsset } from "@/actions/creator";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function DeleteAssetButton({ itemId }: { itemId: string }) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (!confirm("Are you sure you want to delete this asset?")) return;

        startTransition(async () => {
            await deleteAsset(itemId);
        });
    };

    return (
        <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-gray-400 hover:text-red-400"
            title="Delete"
            onClick={handleDelete}
            disabled={isPending}
        >
            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </Button>
    )
}
