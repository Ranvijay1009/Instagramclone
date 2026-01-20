"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { type Comment } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Smile } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

export function CommentsSheet({ comments, children }: { comments: Comment[], children: React.ReactNode }) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader className="text-center">
          <SheetTitle>Comments</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 -mx-6">
          <div className="space-y-4 px-6">
            {comments.map((comment) => (
              <div key={comment.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={comment.user.avatar} />
                  <AvatarFallback>{comment.user.username[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{comment.user.username}</span>
                    <span className="ml-2">{comment.text}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{comment.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <div className="mt-auto border-t pt-4">
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/seed/myuser/100/100" />
                </Avatar>
                <div className="relative flex-1">
                    <Input placeholder="Add a comment..." className="pr-10" />
                    <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8">
                        <Smile className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
