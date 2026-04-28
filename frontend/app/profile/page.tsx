"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { ProfileForm } from "@/components/profile-form";
import { Card } from "@/components/ui/card";
import { useChatStore } from "@/store/chatStore";

export default function ProfilePage() {
  const loadInitialData = useChatStore((state) => state.loadInitialData);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-4">
      <div className="flex items-center justify-between">
        <Logo />
        <Link href="/chat" className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
          <ArrowLeft className="h-4 w-4" />
          Back to chat
        </Link>
      </div>

      <Card className="mx-auto mt-6 max-w-2xl p-6">
        <div className="mb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight">Your profile</h1>
          <p className="mt-2 text-sm leading-6 text-secondary">Update how you appear across conversations.</p>
        </div>
        <ProfileForm />
      </Card>
    </main>
  );
}
