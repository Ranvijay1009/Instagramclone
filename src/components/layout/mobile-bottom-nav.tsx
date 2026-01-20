"use client";

import Link from "next/link";
import { Home, Search, Clapperboard } from "lucide-react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useUser } from "@/firebase";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { user } = useUser();
  const profileHref = user?.displayName ? `/profile/${user.displayName}` : '/login';

  const navLinks = [
    { href: "/", icon: Home },
    { href: "/search", icon: Search },
    { href: "/reels", icon: Clapperboard },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-40">
      <div className="flex justify-around items-center h-full">
        {navLinks.map(({ href, icon: Icon }) => (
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
                strokeWidth={pathname === href ? 2.5 : 2}
              />
              <span className="sr-only">{href.slice(1) || "Home"}</span>
            </Link>
          </Button>
        ))}
        <Link href={profileHref}>
            <Avatar className={cn("h-7 w-7", pathname === profileHref && "ring-2 ring-primary")}>
                <AvatarImage src={user?.photoURL ?? undefined} />
                <AvatarFallback>{user?.displayName?.[0].toUpperCase() ?? 'U'}</AvatarFallback>
            </Avatar>
            <span className="sr-only">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
