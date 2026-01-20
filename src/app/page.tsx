import { PostCard } from "@/components/post-card";
import { StoriesCarousel } from "@/components/stories-carousel";
import { getPosts, getStories } from "@/lib/data";

export default function Home() {
  const stories = getStories();
  const posts = getPosts();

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