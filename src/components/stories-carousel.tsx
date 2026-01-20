"use client";

import type { Story } from "@/lib/data";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { StoryViewer } from "./story-viewer";

export function StoriesCarousel({ stories }: { stories: Story[] }) {
  return (
    <div className="relative py-4 border-b">
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {stories.map((story) => (
            <CarouselItem key={story.id} className="basis-1/4 md:basis-1/5 lg:basis-1/6">
              <StoryViewer story={story}>
                <div className="flex flex-col items-center gap-2 cursor-pointer">
                    <div className={cn("story-ring", story.viewed && "viewed")}>
                        <div className="p-0.5 bg-background rounded-full">
                            <Avatar className="h-16 w-16 border-2 border-background">
                                <AvatarImage src={story.user.avatar} />
                                <AvatarFallback>{story.user.username.charAt(0)}</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                    <p className="text-xs font-medium truncate w-16 text-center">
                        {story.user.username}
                    </p>
                </div>
              </StoryViewer>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}