"use client";

import type { Post } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CommentsSheet } from "./comments-sheet";
import { ShareSheet } from "./share-sheet";

export function PostCard({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [showLikeHeart, setShowLikeHeart] = useState(false);

  const toggleLike = () => {
    setIsLiked((prev) => !prev);
  };
  
  const toggleBookmark = () => {
    setIsBookmarked((prev) => !prev);
  };

  const handleDoubleClick = () => {
    if (!isLiked) {
        toggleLike();
    }
    setShowLikeHeart(true);
    setTimeout(() => {
        setShowLikeHeart(false);
    }, 800);
  }

  return (
    <div className="bg-background md:border rounded-lg">
      <div className="flex items-center p-3">
        <Avatar className="h-8 w-8">
          <AvatarImage src={post.user.avatar} alt={post.user.username} />
          <AvatarFallback>{post.user.username.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <Link href={`/profile/${post.user.username}`} className="font-semibold text-sm ml-3">
            {post.user.username}
        </Link>
        <span className="text-xs text-muted-foreground ml-2">· {post.createdAt}</span>
        <Button variant="ghost" size="icon" className="ml-auto h-8 w-8">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      <div 
        className="relative w-full aspect-square bg-secondary"
        onDoubleClick={handleDoubleClick}
      >
        <Image
          src={post.mediaUrl}
          alt={`Post by ${post.user.username}`}
          fill
          className="object-cover"
          data-ai-hint="post image"
        />
        {showLikeHeart && (
            <div className="absolute inset-0 flex items-center justify-center">
                <Heart className="h-24 w-24 text-white/90 fill-white/90 animate-like-heart-burst" />
            </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9 -ml-2" onClick={toggleLike}>
            <Heart className={cn("h-6 w-6", isLiked && "fill-red-500 text-red-500")} />
            <span className="sr-only">Like</span>
          </Button>
          <CommentsSheet comments={post.comments}>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <MessageCircle className="h-6 w-6" />
              <span className="sr-only">Comment</span>
            </Button>
          </CommentsSheet>
          <ShareSheet>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Send className="h-6 w-6" />
              <span className="sr-only">Share</span>
            </Button>
          </ShareSheet>
          <Button variant="ghost" size="icon" className="h-9 w-9 ml-auto -mr-2" onClick={toggleBookmark}>
            <Bookmark className={cn("h-6 w-6", isBookmarked && "fill-foreground")} />
            <span className="sr-only">Bookmark</span>
          </Button>
        </div>

        <p className="font-semibold text-sm">
          {isLiked ? (post.likes + 1).toLocaleString() : post.likes.toLocaleString()} likes
        </p>

        <p className="text-sm">
          <Link href={`/profile/${post.user.username}`} className="font-semibold mr-2">
            {post.user.username}
          </Link>
          {post.caption}
        </p>
        
        <CommentsSheet comments={post.comments}>
            <p className="text-xs text-muted-foreground cursor-pointer">
                View all {post.commentsCount} comments
            </p>
        </CommentsSheet>
      </div>
    </div>
  );
}