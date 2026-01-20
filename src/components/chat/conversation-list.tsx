import type { Conversation } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface ConversationListProps {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}

export function ConversationList({
  conversations,
  selectedConversation,
  onSelectConversation,
}: ConversationListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h1 className="text-xl font-bold">Messages</h1>
        <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search" className="pl-9" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {conversations.map((c) => (
          <div
            key={c.id}
            className={cn(
              "flex items-center p-3 cursor-pointer hover:bg-secondary",
              selectedConversation?.id === c.id && "bg-secondary"
            )}
            onClick={() => onSelectConversation(c)}
          >
            <Avatar className="h-14 w-14">
              <AvatarImage src={c.user.avatar} />
              <AvatarFallback>{c.user.username[0]}</AvatarFallback>
            </Avatar>
            <div className="ml-3 flex-1">
              <p className="font-semibold">{c.user.name}</p>
              <p className={cn("text-sm", c.unread > 0 ? 'text-foreground font-semibold' : 'text-muted-foreground')}>
                {c.lastMessage} · {c.timestamp}
              </p>
            </div>
            {c.unread > 0 && (
              <div className="w-2.5 h-2.5 rounded-full bg-accent" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
