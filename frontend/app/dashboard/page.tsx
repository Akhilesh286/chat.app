"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  LogOut,
  LockKeyhole,
  MoonStar,
  Palette,
  ShieldCheck,
  UserRoundCog
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { ProfileForm } from "@/components/profile-form";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useChatStore } from "@/store/chatStore";

const sections = [
  { id: "profile", label: "Profile", icon: UserRoundCog },
  { id: "theme", label: "Theme", icon: Palette },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "about", label: "About", icon: BadgeCheck }
] as const;

type SectionId = (typeof sections)[number]["id"];

export default function DashboardPage() {
  const router = useRouter();
  const loadInitialData = useChatStore((state) => state.loadInitialData);
  const currentUser = useChatStore((state) => state.currentUser);
  const resetSession = useChatStore((state) => state.resetSession);
  const [activeSection, setActiveSection] = useState<SectionId>("profile");

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  return (
    <main className="mx-auto flex h-screen max-w-[1450px] gap-2 p-1.5 md:p-2">
      <aside className="flex w-[220px] shrink-0 flex-col rounded-xl border border-border bg-sidebar p-2 shadow-soft">
        <div className="flex items-center gap-2 border-b border-border px-2 py-2.5">
          <Link href="/chat" className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Logo compact />
        </div>

        <div className="border-b border-border px-2.5 py-2.5">
          <p className="font-display text-xl font-bold tracking-tight">Dashboard</p>
          <p className="mt-1 text-sm text-secondary">Manage your account, preferences, and app settings.</p>
        </div>

        <nav className="space-y-1 px-1 py-2.5">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left text-sm transition ${
                activeSection === section.id ? "bg-primary/12 font-semibold text-foreground" : "text-secondary hover:bg-background"
              }`}
            >
              <section.icon className="h-4 w-4" />
              {section.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-border px-1 pt-2.5">
          <Button
            variant="ghost"
            className="w-full justify-start rounded-lg px-2.5"
            onClick={() => {
              resetSession();
              router.push("/login");
            }}
          >
              <LogOut className="h-4 w-4" />
              Logout
          </Button>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <div className="flex h-full min-h-0 flex-col rounded-xl border border-border bg-background shadow-soft">
          <div className="border-b border-border px-2.5 py-2.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-xl font-bold tracking-tight">
                  {activeSection === "profile" && "Profile"}
                  {activeSection === "theme" && "Theme"}
                  {activeSection === "security" && "Security"}
                  {activeSection === "about" && "About"}
                </p>
                <p className="mt-1 text-sm text-secondary">
                  {activeSection === "profile" && "Update how your name, avatar, and bio appear in conversations."}
                  {activeSection === "theme" && "Switch between light and dark mode whenever you want."}
                  {activeSection === "security" && "Review account protection and sign-in preferences."}
                  {activeSection === "about" && "A quick view of the current frontend build and account context."}
                </p>
              </div>
            </div>
          </div>

          <div className="scrollbar-thin flex-1 overflow-y-auto p-3">
          {activeSection === "profile" ? (
            <Card className="p-5">
              <ProfileForm />
            </Card>
          ) : null}

          {activeSection === "theme" ? (
            <Card className="p-5">
              <div className="flex items-center justify-between rounded-lg border border-border bg-background/70 px-3.5 py-3.5">
                <div>
                  <p className="font-semibold">Appearance</p>
                  <p className="mt-1 text-sm text-secondary">Use the toggle to match your preferred light or dark workspace.</p>
                </div>
                <ThemeToggle />
              </div>
              <div className="mt-3 rounded-lg border border-border bg-background/70 p-3.5">
                <div className="flex items-center gap-3">
                  <MoonStar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">Theme-aware interface</p>
                    <p className="text-sm text-secondary">Chat, login, signup, and dashboard screens all follow the selected theme.</p>
                  </div>
                </div>
              </div>
            </Card>
          ) : null}

          {activeSection === "security" ? (
            <Card className="p-5">
              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-background/70 p-3.5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <LockKeyhole className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <p className="font-semibold">Password login</p>
                        <p className="mt-1 text-sm text-secondary">Email and password sign-in is enabled for this frontend flow.</p>
                      </div>
                    </div>
                    <Badge>Active</Badge>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background/70 p-3.5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">Two-factor authentication</p>
                      <p className="mt-1 text-sm text-secondary">Not connected yet. Add your backend flow here when ready.</p>
                    </div>
                    <Button variant="outline" size="sm">Setup later</Button>
                  </div>
                </div>
              </div>
            </Card>
          ) : null}

          {activeSection === "about" ? (
            <Card className="p-5">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-background/70 p-3.5">
                  <p className="text-sm font-semibold">Workspace</p>
                  <p className="mt-2 text-sm text-secondary">Pulse Chat frontend with Next.js App Router, Zustand state, mock Axios API, and WebSocket-ready structure.</p>
                </div>
                <div className="rounded-lg border border-border bg-background/70 p-3.5">
                  <p className="text-sm font-semibold">Signed in as</p>
                  <p className="mt-2 text-sm text-secondary">{currentUser?.username ?? "Guest User"}</p>
                  <p className="mt-1 text-xs text-secondary">{currentUser?.email ?? "No email loaded"}</p>
                </div>
              </div>
            </Card>
          ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
