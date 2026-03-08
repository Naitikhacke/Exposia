import { useState } from "react";
import { createComment } from "@/actions/comments";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";

interface CommentInputProps {
    projectId: string;
    parentId?: string;
    onSuccess?: (newComment: any) => void;
    onCancel?: () => void;
    placeholder?: string;
    autoFocus?: boolean;
}

export function CommentInput({ projectId, parentId, onSuccess, onCancel, placeholder, autoFocus }: CommentInputProps) {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!content.trim()) return;

        setLoading(true);
        const result = await createComment(projectId, content, parentId);
        setLoading(false);

        if (result.error) {
            // Show error
            alert(result.error);
            return;
        }

        if (result.success) {
            setContent("");
            onSuccess?.(result.comment);
        }
    };

    return (
        <div className="space-y-2">
            <div className="relative">
                <textarea
                    autoFocus={autoFocus}
                    value={content}
                    onChange={(e) => setContent(e.target.value.slice(0, 500))}
                    placeholder={placeholder || "Add a comment..."}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 min-h-[80px] resize-none transition-all"
                />
                <div className="absolute bottom-2 right-2 text-xs text-gray-500">
                    {content.length}/500
                </div>
            </div>

            <div className="flex justify-end gap-2">
                {onCancel && (
                    <Button variant="ghost" size="sm" onClick={onCancel} className="text-gray-400 hover:text-white">
                        Cancel
                    </Button>
                )}
                <Button
                    size="sm"
                    onClick={handleSubmit}
                    disabled={!content.trim() || loading}
                    className="bg-white text-black hover:bg-gray-200"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Post"}
                </Button>
            </div>
        </div>
    );
}
