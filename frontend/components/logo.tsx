import { MessageCircleMore } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-card">
        <MessageCircleMore className="h-5 w-5" />
      </div>
      {!compact ? (
        <div>
          <p className="font-display text-lg font-bold tracking-tight">Pulse Chat</p>
          <p className="text-xs text-secondary">Realtime teamwork, minus the clutter.</p>
        </div>
      ) : null}
    </div>
  );
}
