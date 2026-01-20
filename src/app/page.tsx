"use client";

import { PostCard } from "@/components/post-card";
import { StoriesCarousel } from "@/components/stories-carousel";
import { getPosts, getStories, type Post, type Story } from "@/lib/data";
import { useEffect, useState } from "react";

export default function Home() {
  const [stories, setStories] = useState<Story[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Shuffle arrays to simulate a dynamic feed
    const shuffledStories = [...getStories()].sort(() => 0.5 - Math.random());
    const shuffledPosts = [...getPosts()].sort(() => 0.5 - Math.random());
    setStories(shuffledStories);
    setPosts(shuffledPosts);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto">
      <StoriesCarousel stories={stories} />
      <div className="space-y-4 py-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
