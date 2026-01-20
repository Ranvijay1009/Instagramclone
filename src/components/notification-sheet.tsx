import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getNotifications, type Notification } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export function NotificationSheet({ children }: { children: React.ReactNode }) {
  const notifications = getNotifications();

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-1">
          {notifications.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function NotificationItem({ notification }: { notification: Notification }) {
    const textMap = {
        like: "liked your post.",
        comment: `commented: "${notification.comment}"`,
        follow: "started following you.",
        mention: `mentioned you in a comment: "${notification.comment}"`,
    };

    return (
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary">
            <Link href={`/profile/${notification.user.username}`}>
                <Avatar className="h-10 w-10">
                    <AvatarImage src={notification.user.avatar} alt={notification.user.username} />
                    <AvatarFallback>{notification.user.username.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            </Link>
            <p className="flex-1 text-sm text-foreground">
                <Link href={`/profile/${notification.user.username}`} className="font-semibold">{notification.user.username}</Link>
                <span className="ml-1">{textMap[notification.type]}</span>
                <span className="text-muted-foreground ml-2">{notification.createdAt}</span>
            </p>
            {notification.post ? (
                <Link href="#">
                    <div className="relative w-10 h-10">
                        <Image src={notification.post.mediaUrl} alt="post" fill className="object-cover rounded-sm" />
                    </div>
                </Link>
            ) : notification.type === 'follow' ? (
                <Button size="sm" className={cn(!notification.read ? 'bg-primary' : 'bg-secondary text-secondary-foreground')}>Follow</Button>
            ) : null}
        </div>
    )
}
