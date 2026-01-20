"use client";

import type { Conversation, Message } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ArrowLeft, Info, Smile, Mic, Image as ImageIcon, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ChatViewProps {
  conversation: Conversation;
  onBack?: () => void;
}

export function ChatView({ conversation, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState(conversation.messages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (conversation.lastMessage === 'Typing...') {
      setIsTyping(true);
    }
  }, [conversation]);

  const handleSend = () => {
    if (input.trim()) {
      setMessages([
        ...messages,
        {
          id: `m${messages.length + 1}`,
          text: input,
          sender: 'me',
          timestamp: 'now'
        }
      ]);
      setInput("");
      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [
            ...prev,
            {
                id: `m${prev.length + 2}`,
                text: 'Got it!',
                sender: 'them',
                timestamp: 'now'
            }
        ]);
        setIsTyping(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center p-3 border-b">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack} className="mr-2">
            <ArrowLeft />
          </Button>
        )}
        <Avatar className="h-10 w-10">
          <AvatarImage src={conversation.user.avatar} />
          <AvatarFallback>{conversation.user.username[0]}</AvatarFallback>
        </Avatar>
        <div className="ml-3">
          <h2 className="font-semibold">{conversation.user.name}</h2>
          <p className="text-sm text-muted-foreground">{conversation.user.username}</p>
        </div>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Info />
        </Button>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-end gap-2",
              message.sender === "me" ? "justify-end" : "justify-start"
            )}
          >
            {message.sender === "them" && (
              <Avatar className="h-6 w-6">
                <AvatarImage src={conversation.user.avatar} />
              </Avatar>
            )}
            <div
              className={cn(
                "max-w-xs md:max-w-md rounded-2xl px-4 py-2",
                message.sender === "me"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary"
              )}
            >
              <p>{message.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
             <div className="flex items-end gap-2 justify-start">
                <Avatar className="h-6 w-6">
                    <AvatarImage src={conversation.user.avatar} />
                </Avatar>
                <div className="max-w-xs md:max-w-md rounded-2xl px-4 py-2 bg-secondary">
                    <div className="flex gap-1 items-center">
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <footer className="p-3 border-t">
        <div className="flex items-center bg-secondary rounded-full px-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
                <Smile />
            </Button>
            <Input
                type="text"
                placeholder="Message..."
                className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            {input ? (
                 <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleSend}>
                    <span className="font-semibold text-primary">Send</span>
                </Button>
            ) : (
                <div className="flex items-center">
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                        <Mic />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                        <ImageIcon />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9">
                        <Heart />
                    </Button>
                </div>
            )}
        </div>
      </footer>
    </div>
  );
}
