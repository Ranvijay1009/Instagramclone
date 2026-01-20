"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full space-y-4">
      <div className="w-full max-w-sm rounded-lg border p-8 space-y-6">
        <div className="mx-auto w-fit">
          <Logo />
        </div>
        <form className="space-y-2">
          <Input
            placeholder="Phone number, username, or email"
            className="bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
          />
          <Input
            type="password"
            placeholder="Password"
            className="bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
          />
          <Button className="w-full !mt-4" disabled>Log In</Button>
        </form>
        <div className="text-center">
            <Button variant="link" asChild className="p-0 h-auto text-xs">
                <Link href="#">Forgot password?</Link>
            </Button>
        </div>
      </div>
      <div className="w-full max-w-sm rounded-lg border p-6 text-center">
        <p className="text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="font-semibold text-primary">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
