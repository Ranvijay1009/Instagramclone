"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Story } from "@/lib/data";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function StoryViewer({
  story,
  children,
}: {
  story: Story;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (open) {
      setProgress(0);
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setOpen(false);
            return 100;
          }
          return prev + 1;
        });
      }, 50); // 5 second story
    }
    return () => {
      clearInterval(timer);
    };
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="p-0 border-0 bg-black/90 max-w-md h-full max-h-[90vh] flex flex-col rounded-xl">
        <div className="absolute top-4 left-4 right-4 z-10 px-2">
          <Progress value={progress} className="h-1" />
          <DialogHeader className="flex-row items-center gap-3 pt-3 text-white">
            <Avatar className="h-8 w-8">
              <AvatarImage src={story.user.avatar} />
              <AvatarFallback>{story.user.username[0]}</AvatarFallback>
            </Avatar>
            <DialogTitle className="font-semibold text-sm">{story.user.username}</DialogTitle>
            <DialogDescription className="sr-only">Story by {story.user.username}</DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="relative flex-1 w-full h-full rounded-xl overflow-hidden">
          <Image
            src={story.mediaUrl}
            alt={`Story by ${story.user.username}`}
            fill
            className="object-cover"
            data-ai-hint="story image"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
