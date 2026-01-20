"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/");
  };
  
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen p-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="w-full rounded-lg border p-8 space-y-6 text-center">
          <h1 className="text-5xl font-serif tracking-tighter mx-auto my-4">Instagram</h1>
          
          <div className="space-y-2 text-left">
              <Input
                placeholder="Phone number, username, or email"
                className="bg-secondary border-border"
              />
              <Input
                type="password"
                placeholder="Password"
                className="bg-secondary border-border"
              />
              <Button onClick={handleLogin} className="w-full !mt-4">
                Log In
              </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          <Button variant="ghost" className="w-full text-blue-900 dark:text-blue-300 font-semibold" onClick={handleLogin}>
            Log in with Facebook
          </Button>

           <Link href="#" className="text-xs !mt-6 block">
              Forgot password?
            </Link>
        </div>
        <div className="w-full rounded-lg border p-6 text-center mt-4">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="font-semibold text-primary">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
