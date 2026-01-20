"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { Sidebar } from "./layout/sidebar";
import { MobileBottomNav } from "./layout/mobile-bottom-nav";
import { AppHeader } from "./layout/app-header";
import { usePathname } from "next/navigation";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const pathname = usePathname();
  
  const isAuthPage = pathname === "/login" || pathname === "/signup";

  // Render auth pages without the main layout
  if (isAuthPage) {
    return <div className="bg-background">{children}</div>;
  }

  // Render the main app layout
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
