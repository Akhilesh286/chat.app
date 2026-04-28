 "use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Loader2,
  LockKeyhole,
  Mail,
  UserRound,
  XCircle
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const takenUsernames = new Set(["maya", "noah", "elena", "jordan", "pulsechat", "admin"]);

type UsernameState = "idle" | "checking" | "available" | "taken";

export default function SignUpPage() {
  const [username, setUsername] = useState("");
  const [usernameState, setUsernameState] = useState<UsernameState>("idle");

  const normalizedUsername = useMemo(() => username.trim().toLowerCase(), [username]);

  useEffect(() => {
    if (!normalizedUsername) {
      setUsernameState("idle");
      return;
    }

    setUsernameState("checking");

    const timer = window.setTimeout(() => {
      setUsernameState(takenUsernames.has(normalizedUsername) ? "taken" : "available");
    }, 450);

    return () => window.clearTimeout(timer);
  }, [normalizedUsername]);

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
        </div>
        <div className="grid flex-1 place-items-center">
          <Card className="w-full max-w-md p-6">
            <div className="text-center">
              <h1 className="font-display text-3xl font-bold tracking-tight">Create your account</h1>
              <p className="mt-3 text-sm leading-6 text-secondary">
                Set up your profile and start messaging from a clean, realtime-ready interface.
              </p>
            </div>

            <form className="mt-6 space-y-3.5">
              <div className="space-y-2 text-left">
                <label className="text-sm font-medium">Full name</label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                  <Input type="text" placeholder="Ava Brooks" className="pl-10" />
                </div>
                <p className="text-xs text-secondary">Your actual name shown on your profile.</p>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium">Username</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-secondary">
                    @
                  </span>
                  <Input
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value.replace(/\s+/g, ""))}
                    placeholder="avabrooks"
                    className="pl-9 pr-10"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary">
                    {usernameState === "checking" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {usernameState === "available" ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : null}
                    {usernameState === "taken" ? <XCircle className="h-4 w-4 text-rose-500" /> : null}
                  </span>
                </div>
                <p className="text-xs text-secondary">
                  {usernameState === "idle" && "Choose a unique username for mentions and profile links."}
                  {usernameState === "checking" && "Checking username availability..."}
                  {usernameState === "available" && "Username is available."}
                  {usernameState === "taken" && "That username is already taken."}
                </p>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                  <Input type="email" placeholder="you@example.com" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium">Password</label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                  <Input type="password" placeholder="Create a password" className="pl-10" />
                </div>
              </div>

              <Link href="/chat" className="block">
                <Button className="h-11 w-full rounded-xl text-base">
                  Create account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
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
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary">
                Login
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
