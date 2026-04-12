"use client";

import { useEffect, useState } from "react";
import { getProjectComments } from "@/actions/comments";
import { CommentInput } from "./comment-input";
import { CommentItem } from "./comment-item";
import { Loader2, MessageSquare } from "lucide-react";

interface CommentSectionProps {
    projectId: string;
    currentUser: { id: string } | null;
    projectOwnerId: string;
}

export function CommentSection({ projectId, currentUser, projectOwnerId }: CommentSectionProps) {
    const [comments, setComments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        const fetchComments = async () => {
            // Only set loading if it's already false to prevent unnecessary renders, though it starts true.
            const result = await getProjectComments(projectId);
            if (mounted) {
                setComments(result.comments || []);
                setLoading(false);
            }
        };
        fetchComments();
        return () => { mounted = false; };
    }, [projectId]);

    const handleNewComment = (newComment: any) => {
        // If it's a top level comment
        if (!newComment.parentId) {
            setComments([newComment, ...comments]);
        } else {
            // It's a reply, find parent and append
            setComments(prev => prev.map(c => {
                if (c.id === newComment.parentId) {
                    return {
                        ...c,
                        replies: [...(c.replies || []), newComment]
                    };
                }
                return c;
            }));
        }
    };

    const handleDelete = (deletedId: string) => {
        // Remove from top level or replies
        setComments(prev => prev.filter(c => c.id !== deletedId).map(c => ({
            ...c,
            replies: c.replies ? c.replies.filter((r: any) => r.id !== deletedId) : []
        })));
    };

    if (loading) {
        return (
            <div className="flex items-center gap-2 text-gray-500 text-sm py-8">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading discussions...
            </div>
        );
    }

    return (
        <section className="max-w-3xl mx-auto py-12 border-t border-white/5">
            <div className="flex items-center gap-3 mb-8">
                <h3 className="text-xl font-semibold text-white">Discussion</h3>
                <span className="text-sm text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                    {comments.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0)}
                </span>
            </div>

            {currentUser ? (
                <div className="mb-10">
                    <CommentInput
                        projectId={projectId}
                        onSuccess={handleNewComment}
                    />
                </div>
            ) : (
                <div className="mb-10 p-4 bg-white/5 border border-white/10 rounded-lg text-center text-sm text-gray-400">
                    Please <span className="text-white font-medium">sign in</span> to join the discussion.
                </div>
            )}

            <div className="space-y-8">
                {comments.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-20" />
                        <p>No comments yet. Start the conversation.</p>
                    </div>
                ) : (
                    comments.map(comment => (
                        <CommentItem
                            key={comment.id}
                            comment={comment}
                            currentUserId={currentUser?.id}
                            projectOwnerId={projectOwnerId}
                            onDelete={handleDelete}
                            onReplySuccess={handleNewComment}
                        />
                    ))
                )}
            </div>
        </section>
    );
}
