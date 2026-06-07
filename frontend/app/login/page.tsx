 "use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { login } from "@/lib/api";
import { useChatStore } from "@/store/chatStore";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const upsertCurrentUser = useChatStore((state) => state.upsertCurrentUser);
  const loadInitialData = useChatStore((state) => state.loadInitialData);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
        </div>
        <div className="grid flex-1 place-items-center">
          <Card className="w-full max-w-md p-6">
            <div className="text-center">
              <h1 className="font-display text-3xl font-bold tracking-tight">Welcome back</h1>
              <p className="mt-3 text-sm leading-6 text-secondary">
                A clean realtime messaging workspace with responsive chat, profile editing, and theme-aware polish.
              </p>
            </div>

            <form
              className="mt-6 space-y-3.5"
              onSubmit={async (event) => {
                event.preventDefault();
                setSubmitting(true);
                setError(null);

                try {
                  const user = await login({ username, password });
                  upsertCurrentUser(user);
                  await loadInitialData();
                  router.push("/chat");
                } catch {
                  setError("Login failed. Check your username and password.");
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <div className="space-y-2 text-left">
                <label className="text-sm font-medium">Username</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                  <Input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="your_username" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2 text-left">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-sm font-medium">Password</label>
                  <button type="button" className="text-xs font-medium text-primary">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                  <Input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Enter your password" className="pl-10" />
                </div>
              </div>

              {error ? <p className="text-sm text-rose-500">{error}</p> : null}

              <Button type="submit" className="h-11 w-full rounded-xl text-base" disabled={submitting}>
                {submitting ? "Logging in..." : "Login"}
                {!submitting ? <ArrowRight className="h-4 w-4" /> : null}
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <Button variant="outline" className="h-11 w-full rounded-xl text-base">
              <Globe className="h-4 w-4" />
              Continue with Google
            </Button>

            <p className="mt-5 text-center text-sm text-secondary">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-semibold text-primary">
                Sign up
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
