"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { CommentInput } from "./comment-input";
import { deleteComment } from "@/actions/comments";
import { Button } from "@/components/ui/button";
import { Reply, Trash2, MoreHorizontal } from "lucide-react";

interface CommentItemProps {
    comment: any; // Type this properly later
    currentUserId?: string;
    projectOwnerId: string;
    onDelete: (id: string) => void;
    onReplySuccess: (newComment: any) => void;
}

export function CommentItem({ comment, currentUserId, projectOwnerId, onDelete, onReplySuccess }: CommentItemProps) {
    const [isReplying, setIsReplying] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const isAuthor = currentUserId === comment.authorId;
    const isProjectOwner = currentUserId === projectOwnerId;
    const canDelete = isAuthor || isProjectOwner;

    // "Replies are 1-level deep only" logic is handled by parent passing parentId=null only for replies here?
    // Actually, if this is a top-level comment, we allow replying.
    // If this is a reply (parentId existing), we might not allow nested replies or we allow replying to parent again (flat structure visual).
    // Requirement: "Replies are 1-level deep only (no infinite nesting)."

    // So if comment.parentId is set, we don't show reply button? Or reply simply targets the parent?
    // Let's assume strict 1-level for now. Only top-level comments can be replied to.

    const isTopLevel = !comment.parentId;

    const handleDelete = async () => {
        if (!confirm("Delete this comment?")) return;
        setDeleting(true);
        const result = await deleteComment(comment.id);
        if (result.success) {
            onDelete(comment.id);
        } else {
            alert("Failed to delete");
            setDeleting(false);
        }
    };

    return (
        <div className={`group ${!isTopLevel ? "ml-8 md:ml-12 border-l border-white/10 pl-4" : ""}`}>
            <div className="flex gap-3">
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center shrink-0 text-xs font-medium text-gray-300">
                    {comment.author.firstName[0]}{comment.author.lastName[0]}
                </div>

                <div className="flex-1 space-y-1.5">
                    {/* Header: Name + Time */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-medium ${comment.authorId === projectOwnerId ? "text-primary" : "text-white"}`}>
                                {comment.author.firstName} {comment.author.lastName}
                            </span>
                            {comment.authorId === projectOwnerId && (
                                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                                    Creator
                                </span>
                            )}
                            <span className="text-xs text-gray-500">
                                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                            </span>
                        </div>

                        {canDelete && (
                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>

                    {/* Content */}
                    <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                        {comment.content}
                    </p>

                    {/* Actions */}
                    {isTopLevel && currentUserId && (
                        <div className="pt-1">
                            {isReplying ? (
                                <div className="mt-3">
                                    <CommentInput
                                        projectId={comment.projectId}
                                        parentId={comment.id}
                                        autoFocus
                                        onSuccess={(newComment) => {
                                            setIsReplying(false);
                                            onReplySuccess(newComment);
                                        }}
                                        onCancel={() => setIsReplying(false)}
                                    />
                                </div>
                            ) : (
                                <button
                                    onClick={() => setIsReplying(true)}
                                    className="text-xs text-gray-500 hover:text-white flex items-center gap-1.5 transition-colors"
                                >
                                    <Reply className="w-3 h-3" />
                                    Reply
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Render Replies */}
            {comment.replies && comment.replies.length > 0 && (
                <div className="mt-4 space-y-4">
                    {comment.replies.map((reply: any) => (
                        <CommentItem
                            key={reply.id}
                            comment={reply}
                            currentUserId={currentUserId}
                            projectOwnerId={projectOwnerId}
                            onDelete={onDelete}
                            onReplySuccess={onReplySuccess}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
