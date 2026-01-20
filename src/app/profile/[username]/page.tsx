"use client";

import { getProfileData } from "@/lib/data";
import { notFound, useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid3x3, Clapperboard, Contact, Settings } from "lucide-react";
import { useUser } from "@/firebase";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { logout } from "@/firebase/auth";

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const router = useRouter();
  const { user } = useUser();
  const data = getProfileData(username);

  if (!data) {
    notFound();
  }
  
  const isOwner = user?.displayName === username;

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const { user: profileUser, postsCount, followersCount, followingCount, bio, highlights, userPosts } = data;

  return (
    <div className="max-w-4xl mx-auto">
      <header className="flex flex-col md:flex-row gap-8 p-4 md:p-0">
        <div className="flex-shrink-0 mx-auto md:mx-0">
          <Avatar className="w-24 h-24 md:w-36 md:h-36 border-4 border-background ring-2 ring-muted">
            <AvatarImage src={isOwner ? user?.photoURL ?? profileUser.avatar : profileUser.avatar} />
            <AvatarFallback>{profileUser.username.slice(0, 2)}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-light">{profileUser.username}</h2>
            <div className="flex gap-2">
                {isOwner ? (
                  <>
                    <Button size="sm" variant="secondary">Edit Profile</Button>
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <Settings />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                        <DropdownMenuGroup>
                          <ThemeToggle />
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onSelect={handleLogout}>
                          Log Out
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </>
                ) : (
                  <>
                    <Button size="sm">Follow</Button>
                    <Button size="sm" variant="secondary">
                      Message
                    </Button>
                  </>
                )}
            </div>
          </div>
          <div className="flex gap-6 text-sm">
            <div>
              <span className="font-semibold">{postsCount}</span> posts
            </div>
            <div>
              <span className="font-semibold">{followersCount}</span> followers
            </div>
            <div>
              <span className="font-semibold">{followingCount}</span> following
            </div>
          </div>
          <div>
            <h1 className="font-semibold text-sm">{profileUser.name}</h1>
            <p className="text-sm whitespace-pre-line">{bio}</p>
          </div>
        </div>
      </header>

      <div className="py-8">
        <div className="flex gap-6 overflow-x-auto pb-2">
          {highlights.map((h) => (
            <div
              key={h.id}
              className="flex flex-col items-center gap-2 flex-shrink-0"
            >
              <Avatar className="w-16 h-16 ring-2 ring-muted">
                <AvatarImage src={h.cover} />
              </Avatar>
              <p className="text-xs font-medium">{h.title}</p>
            </div>
          ))}
        </div>
      </div>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-auto md:mx-auto border-t md:border-t-0 pt-2 md:pt-0">
          <TabsTrigger value="posts">
            <Grid3x3 className="mr-2 h-4 w-4" /> Posts
          </TabsTrigger>
          <TabsTrigger value="reels">
            <Clapperboard className="mr-2 h-4 w-4" /> Reels
          </TabsTrigger>
          <TabsTrigger value="tagged">
            <Contact className="mr-2 h-4 w-4" /> Tagged
          </TabsTrigger>
        </TabsList>
        <TabsContent value="posts">
          <div className="grid grid-cols-3 gap-1 mt-4">
            {userPosts.map((post) => (
              <div key={post.id} className="relative aspect-square">
                <Image
                  src={post.mediaUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="reels" className="text-center p-8">
          Reels coming soon!
        </TabsContent>
        <TabsContent value="tagged" className="text-center p-8">
          Tagged posts coming soon!
        </TabsContent>
      </Tabs>
    </div>
  );
}
