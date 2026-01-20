"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { signInWithEmail, signInWithGoogle } from "@/firebase/auth";
import { Loader2 } from "lucide-react";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg fill="#1877F2" height="20" width="20" viewBox="0 0 24 24" {...props}>
            <path d="M12 2.04c-5.52 0-10 4.48-10 10s4.48 10 10 10s10-4.48 10-10s-4.48-10-10-10zm2.24 10.43h-1.62v4.96h-2.2V12.47H9.1v-1.9h1.32V9.43c0-1.22.73-1.88 1.83-1.88.52 0 .98.04 1.11.06v1.8h-1.07c-.59 0-.71.28-.71.69v.88h1.9l-.25 1.9z"></path>
        </svg>
    );
}


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFacebookLoading, setIsFacebookLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmail(email, password);
      toast({ title: "Success", description: "Logged in successfully." });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    } finally {
        setIsLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    setIsFacebookLoading(true);
    try {
        await signInWithGoogle();
        toast({ title: "Success", description: "Logged in successfully with Facebook." });
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Error",
            description: error.message,
        });
    } finally {
        setIsFacebookLoading(false);
    }
  }

  return (
    <div className="w-full max-w-xs space-y-5">
        <div className="space-y-4">
            <h1 className="text-xl font-semibold text-center">Log into Instagram</h1>
            <form onSubmit={handleLogin} className="space-y-2">
                <Input
                id="email"
                type="text"
                placeholder="Mobile number, username or email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
                />
                <Input 
                    id="password" 
                    type="password"
                    placeholder="Password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700"
                />
                <Button type="submit" className="w-full !mt-4" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Log in
                </Button>
            </form>
            <div className="text-center">
              <Button variant="link" asChild className="p-0 h-auto">
                <Link href="#">Forgot password?</Link>
              </Button>
            </div>
        </div>

        <div className="space-y-4">
            <Button variant="outline" className="w-full font-semibold" onClick={handleFacebookSignIn} disabled={isFacebookLoading}>
                {isFacebookLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FacebookIcon className="mr-2" />}
                Log in with Facebook
            </Button>
            <Button variant="outline" className="w-full text-primary" asChild>
                <Link href="/signup">
                    Create new account
                </Link>
            </Button>
        </div>
    </div>
  );
}
