import Link from "next/link";
import { ArrowRight, MessageSquareDiff, MoonStar, UserRoundPen, Waves } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <Link href="/login">
            <Button variant="outline">Login</Button>
          </Link>
        </div>

        <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">Realtime Frontend Kit</p>
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Modern chat UI with a calm Telegram-inspired shell.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">
              Next.js App Router, Tailwind, Zustand, Axios mocks, and a WebSocket-ready message flow with light and dark themes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/chat">
                <Button className="h-12 rounded-2xl px-6 text-base">
                  Open chat
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="outline" className="h-12 rounded-2xl px-6 text-base">
                  Edit profile
                </Button>
              </Link>
            </div>
          </div>

          <Card className="overflow-hidden p-2.5">
            <div className="grid gap-2.5 md:grid-cols-[250px_1fr]">
              <div className="rounded-xl bg-background p-2.5">
                <div className="space-y-3">
                  {["Maya Chen", "Noah Carter", "Elena Park"].map((name, index) => (
                    <div key={name} className={`rounded-lg p-2.5 ${index === 0 ? "bg-primary/12" : "bg-sidebar shadow-card"}`}>
                      <p className="font-semibold">{name}</p>
                      <p className="mt-1 text-sm text-secondary">{index === 0 ? "The new onboarding copy reads much better now." : "Realtime updates are looking stable."}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-sidebar p-3.5 shadow-card">
                <div className="space-y-3">
                  <div className="max-w-[78%] rounded-xl rounded-bl-sm bg-background px-3.5 py-2.5 text-sm text-secondary shadow-card">
                    Can the mobile chat slide in after a thread is selected?
                  </div>
                  <div className="ml-auto max-w-[78%] rounded-xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-white shadow-card">
                    Yes. The sidebar becomes fullscreen on mobile and the chat view transitions in cleanly.
                  </div>
                  <div className="rounded-xl border border-border p-3.5">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Feature icon={MessageSquareDiff} title="Responsive chat" />
                      <Feature icon={MoonStar} title="Theme toggle" />
                      <Feature icon={UserRoundPen} title="Profile editing" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid gap-3 pb-4 md:grid-cols-3">
          <InfoCard
            icon={MessageSquareDiff}
            title="Message-first layout"
            text="Conversation previews, unread badges, timestamps, empty states, and mobile-aware transitions."
          />
          <InfoCard
            icon={Waves}
            title="Ready for realtime"
            text="Native WebSocket helper prepared for incoming messages, sending, and typing state."
          />
          <InfoCard
            icon={UserRoundPen}
            title="Reusable architecture"
            text="Typed mocks, modular components, and a Zustand store that can be swapped to a live backend."
          />
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon: Icon,
  title,
  text
}: {
  icon: typeof MessageSquareDiff;
  title: string;
  text: string;
}) {
  return (
    <Card className="p-3.5">
      <Icon className="h-5 w-5 text-primary" />
      <h2 className="mt-4 font-display text-xl font-bold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-secondary">{text}</p>
    </Card>
  );
}

function Feature({
  icon: Icon,
  title
}: {
  icon: typeof MessageSquareDiff;
  title: string;
}) {
  return (
    <div className="rounded-lg bg-background px-3 py-3 text-center shadow-card">
      <Icon className="mx-auto h-5 w-5 text-primary" />
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">{title}</p>
    </div>
  );
}
