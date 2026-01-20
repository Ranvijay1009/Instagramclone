"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { Sidebar } from "./layout/sidebar";
import { MobileBottomNav } from "./layout/mobile-bottom-nav";
import { AppHeader } from "./layout/app-header";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useUser();
  
  const isAuthPage = pathname === "/login" || pathname === "/signup";

  useEffect(() => {
    if (loading) return; // Wait until user status is resolved
    if (!user && !isAuthPage) {
      router.replace("/login");
    } else if (user && isAuthPage) {
      router.replace("/");
    }
  }, [user, loading, isAuthPage, router]);

  // Show a loader while authentication is in progress or redirecting
  if (loading || (!user && !isAuthPage) || (user && isAuthPage)) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // Render auth pages without the main layout
  if (isAuthPage) {
    return <div className="bg-background">{children}</div>;
  }

  // Render the main app layout for authenticated users
  if (isDesktop) {
    return (
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 pl-20 lg:pl-64 transition-all duration-300 ease-in-out">
            <div className="w-full h-full mx-auto max-w-3xl py-8 px-4">
              {children}
            </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-1 pb-16 pt-14">
        <div className="p-4">{children}</div>
      </main>
      <MobileBottomNav />
    </div>
  );
}
