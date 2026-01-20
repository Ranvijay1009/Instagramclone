"use client";

import { useEffect, useState } from "react";
import { getConversations, type Conversation } from "@/lib/data";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ConversationList } from "@/components/chat/conversation-list";
import { ChatView } from "@/components/chat/chat-view";
import { Send } from "lucide-react";

export default function InboxPage() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    const convos = getConversations();
    setConversations(convos);
    if (isDesktop) {
      setSelectedConversation(convos[0] || null);
    } else {
      setSelectedConversation(null);
    }
  }, [isDesktop]);

  if (isDesktop) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 h-[calc(100vh-4rem)] border rounded-lg overflow-hidden">
        <div className="col-span-1 md:border-r">
          <ConversationList
            conversations={conversations}
            selectedConversation={selectedConversation}
            onSelectConversation={setSelectedConversation}
          />
        </div>
        <div className="md:col-span-2 xl:col-span-3">
          {selectedConversation ? (
            <ChatView 
              key={selectedConversation.id} 
              conversation={selectedConversation} 
            />
          ) : (
            <div className="flex h-full items-center justify-center">
                <div className="text-center">
                    <div className="p-4 rounded-full border-2 border-foreground inline-block">
                        <Send className="w-12 h-12" />
                    </div>
                    <h2 className="mt-4 text-2xl font-light">Your Messages</h2>
                    <p className="text-muted-foreground">Send private photos and messages to a friend or group.</p>
                </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Mobile view
  if (selectedConversation) {
    return <ChatView conversation={selectedConversation} onBack={() => setSelectedConversation(null)} />;
  }

  return <ConversationList conversations={conversations} onSelectConversation={setSelectedConversation} />;
}
