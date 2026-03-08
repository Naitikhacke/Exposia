'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { createConversation, sendMessage, getMessages } from '@/actions/chat';
import { MessageSquare } from 'lucide-react';

interface Message {
    id: string;
    content: string;
    senderId: string;
    createdAt: string | Date;
}

interface Conversation {
    id: string;
    intent: string;
    messages: Message[];
}

interface ChatWindowProps {
    currentUserId: string;
    recipientId: string;
    recipientName: string;
    initialConversation?: Conversation | null;
}

const BUSINESS_INTENTS = [
    "Buy Product",
    "Bulk Order Inquiry",
    "Collaboration Request",
    "Service Inquiry",
    "Custom Order",
    "Other Business Query"
];

export function ChatWindow({ currentUserId, recipientId, recipientName, initialConversation }: ChatWindowProps) {
    const [conversation, setConversation] = useState<Conversation | null>(initialConversation || null);
    const [messages, setMessages] = useState<Message[]>(
        initialConversation?.messages.map(m => ({
            ...m,
            createdAt: new Date(m.createdAt)
        })) || []
    );
    const [inputText, setInputText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleIntentSelect = async (intent: string) => {
        setIsLoading(true);
        try {
            const newConv = await createConversation([currentUserId, recipientId], intent);
            // transform date strings if necessary (server actions serialize dates)
            const formattedConv = {
                ...newConv,
                messages: newConv.messages.map((m: any) => ({
                    ...m,
                    createdAt: new Date(m.createdAt)
                }))
            };
            setConversation(formattedConv);
            setMessages(formattedConv.messages);
        } catch (error) {
            console.error("Failed to start conversation", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendMessage = async () => {
        if (!inputText.trim() || !conversation) return;

        // Optimistic update
        const tempMsg: Message = {
            id: 'temp-' + Date.now(),
            content: inputText,
            senderId: currentUserId,
            createdAt: new Date()
        };
        setMessages(prev => [...prev, tempMsg]);
        setInputText("");

        try {
            const sentMsg = await sendMessage(conversation.id, currentUserId, inputText);
            const formattedMsg = { ...sentMsg, createdAt: new Date(sentMsg.createdAt) };
            setMessages(prev => prev.map(m => m.id === tempMsg.id ? formattedMsg : m));
        } catch (error) {
            console.error("Failed to send", error);
            // Rollback or show error
        }
    };

    if (!recipientId) {
        return (
            <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto border rounded-xl overflow-hidden bg-slate-50 shadow-sm items-center justify-center p-8 text-center">
                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                    <MessageSquare className="w-8 h-8 text-slate-400" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">Your Messages</h2>
                <p className="text-slate-500 max-w-sm">
                    Select a conversation or visit a user's profile to start a new chat.
                </p>
            </div>
        );
    }

    if (!conversation) {
        return (
            <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto p-4">
                <Card className="p-6 space-y-4">
                    <h2 className="text-xl font-bold">Start a Business Conversation</h2>
                    <p className="text-gray-500">
                        To ensure professional communication with <span className="font-semibold">{recipientName}</span>, please select a topic for your first message.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        {BUSINESS_INTENTS.map((intent) => (
                            <Button
                                key={intent}
                                variant="outline"
                                className="h-auto py-4 px-6 text-left justify-start hover:bg-slate-50 transition-colors"
                                onClick={() => handleIntentSelect(intent)}
                                disabled={isLoading}
                            >
                                {intent}
                            </Button>
                        ))}
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-md border border-yellow-200 text-sm text-yellow-800 mt-4">
                        <span role="img" aria-label="info">🔒</span> casual usage is restricted. Please keep conversations business-focused.
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto border rounded-xl overflow-hidden bg-white shadow-sm">
            {/* Header */}
            <div className="bg-slate-100 p-4 border-b flex justify-between items-center">
                <div>
                    <h3 className="font-semibold">{recipientName}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                        {conversation.intent}
                    </span>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                {messages.map((msg) => {
                    const isMe = msg.senderId === currentUserId;
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border rounded-tl-none text-gray-800'
                                }`}>
                                <p className="text-sm">{msg.content}</p>
                                <p className={`text-[10px] mt-1 ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t">
                <form
                    onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                    className="flex gap-2"
                >
                    <Input
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Type your business inquiry..."
                        className="flex-1"
                    />
                    <Button type="submit" disabled={!inputText.trim()}>
                        Send
                    </Button>
                </form>
            </div>
        </div>
    );
}
