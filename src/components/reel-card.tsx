"use client";

import type { Reel } from "@/lib/data";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Send, MoreVertical, Music } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CommentsSheet } from "./comments-sheet";
import { ShareSheet } from "./share-sheet";

export function ReelCard({ reel }: { reel: Reel }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="relative h-full w-full bg-black">
      <Image
        src={reel.mediaUrl}
        alt={`Reel by ${reel.user.username}`}
        fill
        className="object-cover opacity-90"
        data-ai-hint="reel video"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white bg-gradient-to-t from-black/50 to-transparent">
        {/* Header - empty for now to match IG */}
        <div className="flex justify-end">
            {/* Can add camera icon here */}
        </div>

        {/* Footer */}
        <div className="flex items-end gap-3">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <Link href={`/profile/${reel.user.username}`}>
                <Avatar className="h-10 w-10 border-2 border-white">
                  <AvatarImage src={reel.user.avatar} />
                  <AvatarFallback>{reel.user.username[0]}</AvatarFallback>
                </Avatar>
              </Link>
              <Link href={`/profile/${reel.user.username}`} className="font-semibold">{reel.user.username}</Link>
              <Button size="sm" variant="outline" className="text-white bg-transparent border-white h-8 text-sm">Follow</Button>
            </div>
            <p className="text-sm font-medium">{reel.caption}</p>
            <div className="flex items-center gap-2 text-sm font-medium">
                <Music className="h-4 w-4" />
                <p>{reel.song}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-1 text-center">
                <Button variant="ghost" size="icon" className="text-white h-12 w-12" onClick={() => setIsLiked(!isLiked)}>
                    <Heart className={cn("h-7 w-7", isLiked && "fill-red-500 text-red-500")} />
                </Button>
                <span className="text-xs font-semibold">{reel.likes.toLocaleString()}</span>
            </div>
            <CommentsSheet comments={reel.comments}>
                <div className="flex flex-col items-center gap-1 text-center cursor-pointer">
                    <Button variant="ghost" size="icon" className="text-white h-12 w-12">
                        <MessageCircle className="h-7 w-7" />
                    </Button>
                    <span className="text-xs font-semibold">{reel.commentsCount.toLocaleString()}</span>
                </div>
            </CommentsSheet>
            <ShareSheet>
                <Button variant="ghost" size="icon" className="text-white h-12 w-12">
                    <Send className="h-7 w-7" />
                </Button>
            </ShareSheet>
             <Button variant="ghost" size="icon" className="text-white h-12 w-12">
                <MoreVertical className="h-7 w-7" />
            </Button>
            <div className="h-10 w-10 border-2 border-white rounded-md overflow-hidden">
                <Image src={reel.user.avatar} alt="Song cover" width={40} height={40} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}