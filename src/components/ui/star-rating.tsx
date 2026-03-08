"use client"

import { Star, StarHalf } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface StarRatingProps {
    total?: number
    value: number
    readOnly?: boolean
    onChange?: (value: number) => void
    size?: "sm" | "md" | "lg"
}

export function StarRating({
    total = 5,
    value,
    readOnly = false,
    onChange,
    size = "md"
}: StarRatingProps) {
    const [hoverValue, setHoverValue] = useState<number | null>(null)

    const handleMouseEnter = (index: number) => {
        if (!readOnly) setHoverValue(index)
    }

    const handleMouseLeave = () => {
        if (!readOnly) setHoverValue(null)
    }

    const handleClick = (index: number) => {
        if (!readOnly && onChange) {
            onChange(index)
        }
    }

    const iconSize = size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-6 h-6"

    return (
        <div className="flex items-center gap-0.5" onMouseLeave={handleMouseLeave}>
            {Array.from({ length: total }, (_, i) => {
                const starValue = i + 1
                const currentValue = hoverValue !== null ? hoverValue : value

                // Determine icon type state
                let isFull = currentValue >= starValue
                let isHalf = !isFull && currentValue >= (starValue - 0.5)

                // If hovering, we usually snap to full integer for simplicity unless precise input supported
                // For this requirement, input is 1-5 integers. So hover always shows full.
                if (hoverValue !== null) {
                    isFull = hoverValue >= starValue
                    isHalf = false
                }

                return (
                    <button
                        key={i}
                        type="button"
                        onClick={() => handleClick(starValue)}
                        onMouseEnter={() => handleMouseEnter(starValue)}
                        className={cn(
                            "transition-colors focus:outline-none",
                            readOnly ? "cursor-default" : "cursor-pointer",
                            (isFull || isHalf) ? "text-yellow-400" : "text-gray-600"
                        )}
                        disabled={readOnly}
                    >
                        {isHalf ? (
                            <StarHalf className={cn(iconSize, "fill-yellow-400")} />
                        ) : (
                            <Star className={cn(iconSize, isFull && "fill-yellow-400")} />
                        )}
                    </button>
                )
            })}
        </div>
    )
}
