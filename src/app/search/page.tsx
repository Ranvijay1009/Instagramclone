"use client";

import { getPosts } from "@/lib/data";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";

export default function SearchPage() {
  const allPosts = useMemo(() => getPosts(), []);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    if (!searchTerm) {
      // Shuffle posts for a varied grid on initial load/empty search
      return [...allPosts].sort(() => 0.5 - Math.random());
    }
    return allPosts.filter(
      (post) =>
        post.caption.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allPosts, searchTerm]);

  return (
    <div className="w-full">
      <div className="relative mb-4">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search"
          className="pl-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-3 gap-1">
        {filteredPosts.map((post) => (
          <div key={post.id} className="relative aspect-square">
            <Image
              src={post.mediaUrl}
              alt={post.caption}
              fill
              className="object-cover"
              data-ai-hint="post image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
