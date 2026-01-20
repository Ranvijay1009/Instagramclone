"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full space-y-4">
      <div className="w-full max-w-sm rounded-lg border p-8 space-y-6 text-center">
        <h1 className="text-5xl font-bold tracking-tighter font-headline">Instagram</h1>
        <form className="space-y-2 text-left">
          <Input
            placeholder="Phone number, username, or email"
            className="bg-secondary border-border"
          />
          <Input
            type="password"
            placeholder="Password"
            className="bg-secondary border-border"
          />
          <Button type="submit" className="w-full !mt-4">Log In</Button>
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
