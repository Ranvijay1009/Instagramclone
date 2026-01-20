"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full space-y-4">
        <div className="w-full max-w-sm rounded-lg border p-8 space-y-4 text-center">
            <h1 className="text-5xl font-bold tracking-tighter font-headline">Instagram</h1>
            <p className="font-semibold text-muted-foreground">
              Sign up to see photos and videos from your friends.
            </p>
            
            <form className="space-y-2 text-left !mt-6">
                <Input id="email" type="email" placeholder="Email" className="bg-secondary border-border" />
                <Input id="username" type="text" placeholder="Username" className="bg-secondary border-border" />
                <Input id="password" type="password" placeholder="Password" className="bg-secondary border-border" />
                <Button type="submit" className="w-full !mt-4">
                    Sign Up
                </Button>
            </form>
        </div>
        <div className="w-full max-w-sm rounded-lg border p-6 text-center">
          <p className="text-sm">
              Have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                  Log in
              </Link>
          </p>
        </div>
    </div>
  );
}
