"use client";

import Link from "next/link";
import { Home, Search, Clapperboard, User } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  
  // Hardcoded user for profile link since auth is removed
  const user = {
      displayName: 'user1',
      photoURL: "https://picsum.photos/seed/myuser/100/100"
  }

  const navLinks = [
    { href: "/", icon: Home },
    { href: "/search", icon: Search },
    { href: "/reels", icon: Clapperboard },
    { href: `/profile/${user.displayName}`, icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-40">
      <div className="flex justify-around items-center h-full">
        {navLinks.map(({ href, icon: Icon }) => {
          if (href === '#') return null;
          let isActive = pathname === href;
          
          if (href.startsWith('/profile')) {
            isActive = pathname === `/profile/${user.displayName}`;
            return (
                 <Link href={href} key={href}>
                    <Avatar className={cn("h-7 w-7", isActive && "ring-2 ring-primary")}>
                        <AvatarImage src={user.photoURL} />
                        <AvatarFallback>{user.displayName?.[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">Profile</span>
                 </Link>
            )
          }

          return (
            <Button
              key={href}
              variant="ghost"
              size="icon"
              asChild
              className="h-12 w-12"
            >
              <Link href={href}>
                <Icon
                  className="h-7 w-7"
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className="sr-only">{href.slice(1) || "Home"}</span>
              </Link>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
