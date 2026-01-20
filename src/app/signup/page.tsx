"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  const router = useRouter();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen p-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="w-full rounded-lg border p-8 space-y-6 text-center">
            <h1 className="text-5xl font-bold tracking-tighter font-headline">Instagram</h1>
            <p className="font-semibold text-muted-foreground">
              Sign up to see photos and videos from your friends.
            </p>
            
            <form className="space-y-2 text-left !mt-6" onSubmit={handleSignUp}>
                <Input id="email" type="email" placeholder="Email" className="bg-secondary border-border" />
                <Input id="username" type="text" placeholder="Username" className="bg-secondary border-border" />
                <Input id="password" type="password" placeholder="Password" className="bg-secondary border-border" />
                <Button type="submit" className="w-full !mt-4">
                    Sign Up
                </Button>
            </form>
        </div>
        <div className="w-full rounded-lg border p-6 text-center mt-4">
          <p className="text-sm">
              Have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                  Log in
              </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
