"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Grid, Clapperboard, PlusCircle, RadioTower } from "lucide-react";
import { Button } from "./ui/button";

const createOptions = [
    { title: 'Post', icon: Grid, href: '#' },
    { title: 'Reel', icon: Clapperboard, href: '#' },
    { title: 'Story', icon: PlusCircle, href: '#' },
    { title: 'Live', icon: RadioTower, href: '#' }
]

export function CreateDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md p-0 gap-0">
        <DialogHeader className="p-4 text-center border-b">
          <DialogTitle>Create</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col">
            {createOptions.map((opt, index) => (
                <div key={opt.title}>
                    <Button variant="ghost" className="justify-between rounded-none p-4 h-auto text-base w-full">
                        <span>{opt.title}</span>
                        <opt.icon className="h-6 w-6 text-muted-foreground" />
                    </Button>
                    {index < createOptions.length - 1 && <Separator />}
                </div>
            ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
