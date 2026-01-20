import Link from "next/link";
import { Send, PlusSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { NotificationSheet } from "../notification-sheet";
import { CreateDialog } from "../create-dialog";
import { ThemeSwitch } from "../theme-switch";

export function AppHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-background/95 backdrop-blur-sm border-b z-40">
      <div className="flex items-center justify-between h-full px-4">
        <Link href="/">
          <Logo />
          <span className="sr-only">Home</span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeSwitch />
          <CreateDialog>
            <Button variant="ghost" size="icon">
              <PlusSquare className="h-6 w-6" />
              <span className="sr-only">Create Post</span>
            </Button>
          </CreateDialog>
          <NotificationSheet>
            <Button variant="ghost" size="icon">
                <Send className="h-6 w-6" />
                <span className="sr-only">Notifications</span>
            </Button>
          </NotificationSheet>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/direct/inbox">
              <Send className="h-6 w-6" />
              <span className="sr-only">Direct Messages</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
