import { getConversations } from '@/actions/chat';
import { ChatWindow } from '@/components/features/chat/chat-window';
import { prisma } from '@/lib/prisma';
import { cookies } from "next/headers";
import { decrypt } from "@/lib/session";
import { redirect } from "next/navigation";

type ConversationWithRelations = Awaited<ReturnType<typeof getConversations>>[number];

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ recipientId?: string }> }) {
    const { recipientId } = await searchParams;

    // Get current user from session
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;
    const payload = await decrypt(session);
    const currentUserId = payload?.userId as string | undefined;

    if (!currentUserId) {
        redirect("/login");
    }

    const currentUser = await prisma.user.findUnique({
        where: { id: currentUserId }
    });

    if (!currentUser) {
        redirect("/login");
    }

    let recipientName = "User";

    // If we have a recipientId, try to fetch their details
    if (recipientId) {
        const u = await prisma.user.findUnique({ where: { id: recipientId } });
        if (u) recipientName = u.firstName + " " + u.lastName;
    }

    // Check if conversation exists
    const myConversations = await getConversations(currentUser.id);
    let existingConv: ConversationWithRelations | undefined;

    if (recipientId) {
        existingConv = myConversations.find((c: ConversationWithRelations) =>
            c.participants.some((p: { id: string }) => p.id === recipientId)
        );
    }

    // Serialize dates for Client Component
    const serializableConv = existingConv ? {
        ...existingConv,
        createdAt: existingConv.createdAt.toISOString(),
        updatedAt: existingConv.updatedAt.toISOString(),
        messages: existingConv.messages.map((m: any) => ({
            ...m,
            createdAt: m.createdAt.toISOString()
        }))
    } : null;

    return (
        <div className="container mx-auto py-8">
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Messages</h1>
                <p className="text-gray-500">Logged in as: {currentUser.firstName} {currentUser.lastName}</p>
            </div>

            <ChatWindow
                currentUserId={currentUser.id}
                recipientId={recipientId || ""}
                recipientName={recipientName}
                initialConversation={serializableConv as any}
            />
        </div>
    );
}
