 "use client";

import Link from "next/link";
import { CheckCheck, ChevronLeft, EllipsisVertical, Flag, Info, Lock, Settings2, Trash2, UserX, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Conversation } from "@/types/chat";
import { Avatar } from "./avatar";
import { Button } from "./ui/button";

export function ChatHeader({
  conversation,
  online,
  onBack,
  selectedCount = 0,
  onDeleteSelected,
  onClearSelection
}: {
  conversation: Conversation;
  online: boolean;
  onBack?: () => void;
  selectedCount?: number;
  onDeleteSelected?: (mode: "me" | "both") => void;
  onClearSelection?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const deleteRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
      if (!deleteRef.current?.contains(event.target as Node)) {
        setDeleteOpen(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex items-center gap-3 border-b border-border px-3 py-2.5">
      {onBack ? (
        <Button variant="ghost" size="icon" onClick={onBack} className="md:hidden">
          <ChevronLeft className="h-5 w-5" />
        </Button>
      ) : null}
      <Avatar name={conversation.username} />
      <div className="min-w-0">
        <p className="truncate font-semibold">{conversation.username}</p>
        <p className="text-sm text-secondary">{online ? "Online" : "Offline"}</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        {selectedCount > 0 ? (
          <>
            <span className="inline-flex items-center gap-1 rounded-lg bg-primary/12 px-2.5 py-1 text-xs font-medium text-foreground">
              <CheckCheck className="h-3.5 w-3.5" />
              {selectedCount} selected
            </span>
            <div className="relative" ref={deleteRef}>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Delete selected messages"
                onClick={() => setDeleteOpen((value) => !value)}
              >
                <Trash2 className="h-4 w-4 text-rose-500" />
              </Button>
              {deleteOpen ? (
                <div className="absolute right-0 top-11 z-20 w-44 rounded-xl border border-border bg-sidebar p-1.5 shadow-soft">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-rose-500 hover:bg-rose-500/10"
                    onClick={() => {
                      onDeleteSelected?.("me");
                      setDeleteOpen(false);
                    }}
                  >
                    Delete from me
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-rose-500 hover:bg-rose-500/10"
                    onClick={() => {
                      onDeleteSelected?.("both");
                      setDeleteOpen(false);
                    }}
                  >
                    Delete from both
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setDeleteOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : null}
            </div>
            <Button variant="ghost" size="icon" aria-label="Clear selection" onClick={onClearSelection}>
              <X className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <div className="relative" ref={menuRef}>
            <Button variant="ghost" size="icon" aria-label="Open chat menu" onClick={() => setOpen((value) => !value)}>
              <EllipsisVertical className="h-4 w-4" />
            </Button>
            {open ? (
              <div className="absolute right-0 top-11 z-20 w-52 rounded-xl border border-border bg-sidebar p-1.5 shadow-soft">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-background"
                  onClick={() => setOpen(false)}
                >
                  <Settings2 className="h-4 w-4 text-secondary" />
                  Chat settings
                </Link>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-foreground transition hover:bg-background"
                  onClick={() => setOpen(false)}
                >
                  <Info className="h-4 w-4 text-secondary" />
                  View profile
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-foreground transition hover:bg-background"
                  onClick={() => setOpen(false)}
                >
                  <Lock className="h-4 w-4 text-secondary" />
                  Mute notifications
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-foreground transition hover:bg-background"
                  onClick={() => setOpen(false)}
                >
                  <Flag className="h-4 w-4 text-secondary" />
                  Report chat
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-rose-500 transition hover:bg-rose-500/10"
                  onClick={() => setOpen(false)}
                >
                  <UserX className="h-4 w-4" />
                  Block user
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-rose-500 transition hover:bg-rose-500/10"
                  onClick={() => setOpen(false)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete chat
                </button>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </header>
  );
}
