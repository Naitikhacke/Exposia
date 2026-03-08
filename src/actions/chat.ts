'use server';

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createConversation(participantIds: string[], intent: string) {
    if (!participantIds || participantIds.length === 0) {
        throw new Error("Participants are required");
    }

    const validIntents = [
        "Buy Product",
        "Bulk Order Inquiry",
        "Collaboration Request",
        "Service Inquiry",
        "Custom Order",
        "Other Business Query"
    ];

    if (!validIntents.includes(intent)) {
        throw new Error("Invalid intent");
    }

    // Check if conversation already exists between these users with the same intent?
    // For now, let's allow multiple conversations or just create a new one.
    // The prompt implies a "first message" scenario.

    // Let's create the conversation
    try {
        const conversation = await prisma.conversation.create({
            data: {
                intent: intent,
                participants: {
                    connect: participantIds.map((id) => ({ id })),
                },
                messages: {
                    create: {
                        content: `Started conversation with intent: ${intent}`,
                        senderId: participantIds[0], // Assuming the first participant is the creator
                    }
                }
            },
            include: {
                messages: true,
            }
        });

        revalidatePath('/messages');
        return conversation;
    } catch (error) {
        console.error("Error creating conversation:", error);
        throw new Error("Failed to create conversation");
    }
}

export async function sendMessage(conversationId: string, senderId: string, content: string) {
    if (!content || !conversationId || !senderId) {
        throw new Error("Missing required fields");
    }

    try {
        const message = await prisma.message.create({
            data: {
                content,
                conversationId,
                senderId,
            }
        });

        revalidatePath(`/messages`); // Revalidate specific conversation path if needed
        return message;
    } catch (error) {
        console.error("Error sending message:", error);
        throw new Error("Failed to send message");
    }
}

export async function getConversations(userId: string) {
    try {
        const conversations = await prisma.conversation.findMany({
            where: {
                participants: {
                    some: {
                        id: userId
                    }
                }
            },
            include: {
                participants: true,
                messages: {
                    orderBy: {
                        createdAt: 'desc'
                    },
                    take: 1
                }
            },
            orderBy: {
                updatedAt: 'desc'
            }
        });
        return conversations;
    } catch (error) {
        console.error("Error fetching conversations:", error);
        throw new Error("Failed to fetch conversations");
    }
}

export async function getMessages(conversationId: string) {
    try {
        const messages = await prisma.message.findMany({
            where: {
                conversationId
            },
            orderBy: {
                createdAt: 'asc'
            },
            include: {
                sender: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                    }
                }
            }
        });
        return messages;
    } catch (error) {
        console.error("Error fetching messages:", error);
        throw new Error("Failed to fetch messages");
    }
}
