"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { signInWithEmail, signInWithGoogle } from "@/firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signInWithEmail(email, password);
      // AppLayout will handle redirect
    } catch (error: any) {
      setError(error.message);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      // AppLayout will handle redirect
    } catch (error: any) {
       setError(error.message);
       toast({
        variant: "destructive",
        title: "Google Sign-In Failed",
        description: error.message,
      });
    } finally {
      setGoogleLoading(false);
    }
  }
  
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen p-4 bg-background">
      <div className="w-full max-w-sm">
        <form onSubmit={handleLogin} className="w-full rounded-lg border p-8 space-y-6 text-center">
          <h1 className="text-5xl font-serif tracking-tighter mx-auto my-4">Instagram</h1>
          
          <div className="space-y-2 text-left">
              <Input
                placeholder="Email"
                type="email"
                className="bg-secondary border-border"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                className="bg-secondary border-border"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" disabled={loading || googleLoading} className="w-full !mt-4">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Log In
              </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          <Button variant="outline" type="button" disabled={loading || googleLoading} className="w-full font-semibold" onClick={handleGoogleSignIn}>
            {googleLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.05 12.01c0-.82-.07-1.61-.2-2.38H12.03v4.51h5.62c-.25 1.45-1.01 2.68-2.19 3.53v3.01h3.86c2.26-2.08 3.56-5.17 3.56-8.67zM12.03 24c3.24 0 5.95-1.07 7.93-2.9l-3.86-3.01c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.1-6.73-4.92H1.58v3.1C3.57 21.39 7.55 24 12.03 24zM5.3 14.3c-.18-.54-.28-1.11-.28-1.69s.1-1.15.28-1.69V7.81H1.58C.69 9.63.19 11.75.19 14s.5 4.37 1.39 6.19l3.72-3.09zM12.03 4.98c1.75 0 3.32.61 4.56 1.79l3.43-3.43C17.98 1.19 15.27 0 12.03 0 7.55 0 3.57 2.61 1.58 6.09l3.72 3.09c.95-2.82 3.6-4.92 6.73-4.92z"></path></svg>
            )}
            Continue with Google
          </Button>

           <Link href="#" className="text-xs !mt-6 block">
              Forgot password?
            </Link>
        </form>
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
