"use client";

import Link from "next/link";
import {
  Home,
  Search,
  Clapperboard,
  Send,
  Heart,
  PlusSquare,
  Menu,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "../theme-toggle";
import { NotificationSheet } from "../notification-sheet";
import { CreateDialog } from "../create-dialog";
import { useUser } from "@/firebase";

const navLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Search", href: "/search", icon: Search },
  { name: "Reels", href: "/reels", icon: Clapperboard },
  { name: "Messages", href: "/direct/inbox", icon: Send },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  const mainNav = navLinks.map(({ name, href, icon: Icon }) => {
    const isActive = pathname === href;
    return (
      <Link href={href} key={name}>
        <div
          className={cn(
            "flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors",
            isActive && "font-bold"
          )}
        >
          <Icon strokeWidth={isActive ? 2.5 : 2} className="h-6 w-6" />
          <span className="hidden lg:inline">{name}</span>
        </div>
      </Link>
    );
  });
  
  const profileIsActive = user && pathname.startsWith(`/profile/${user.displayName}`);

  return (
    <aside className="fixed left-0 top-0 h-full w-20 lg:w-64 border-r z-50 bg-background transition-all duration-300 ease-in-out">
      <div className="flex flex-col h-full">
        <div className="h-20 flex items-center px-6">
          <Link href="/">
            <div className="hidden lg:block">
              <Logo />
            </div>
            <div className="block lg:hidden">
              {/* Using a simplified icon for collapsed sidebar */}
              <svg
                className="h-8 w-8 text-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
            </div>
            <span className="sr-only">Home</span>
          </Link>
        </div>
        <nav className="flex-1 space-y-2 px-3">
            {mainNav}
            <NotificationSheet>
                <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                    <Heart className="h-6 w-6" />
                    <span className="hidden lg:inline">Notifications</span>
                </div>
            </NotificationSheet>
            <CreateDialog>
                <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                    <PlusSquare className="h-6 w-6" />
                    <span className="hidden lg:inline">Create</span>
                </div>
            </CreateDialog>
              <Link href={user ? `/profile/${user.displayName}` : '/login'}>
                  <div
                  className={cn(
                      "flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors",
                      profileIsActive && "font-bold"
                  )}
                  >
                      <Avatar className="h-6 w-6">
                          <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/myuser/100/100"} />
                          <AvatarFallback>{user?.displayName?.[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="hidden lg:inline">Profile</span>
                  </div>
              </Link>
        </nav>
        <div className="p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                <Menu className="h-6 w-6" />
                <span className="hidden lg:inline">More</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-56">
              <ThemeToggle />
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </aside>
  );
}