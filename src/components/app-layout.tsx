"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { Sidebar } from "./layout/sidebar";
import { MobileBottomNav } from "./layout/mobile-bottom-nav";
import { AppHeader } from "./layout/app-header";
import { useUser } from "@/firebase";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "./ui/skeleton";

function LoadingScreen() {
    return (
        <div className="flex h-screen w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Skeleton className="h-16 w-16 rounded-full" />
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-32" />
            </div>
        </div>
    )
}


export function AppLayout({ children }: { children: React.ReactNode }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { user, loading, claims } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = pathname === "/login" || pathname === "/signup";

  useEffect(() => {
    if (loading) return;
    if (!user && !isAuthPage) {
      router.replace("/login");
    }
    if (user && isAuthPage) {
      router.replace("/");
    }
  }, [user, loading, router, isAuthPage, pathname]);


  if (isAuthPage) {
    return <div className="flex min-h-screen items-center justify-center p-4 bg-background">{children}</div>;
  }
  
  if (loading || !user) {
    return <LoadingScreen />;
  }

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
