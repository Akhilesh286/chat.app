"use client";

import Link from "next/link";
import { Archive, Search, Settings2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useChatStore } from "@/store/chatStore";
import { ConversationItem } from "./conversation-item";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Skeleton } from "./ui/skeleton";

export function Sidebar({
  mobile,
  onConversationSelect
}: {
  mobile?: boolean;
  onConversationSelect?: () => void;
}) {
  const conversations = useChatStore((state) => state.conversations);
  const activeConversationId = useChatStore((state) => state.activeConversationId);
  const setActiveConversation = useChatStore((state) => state.setActiveConversation);
  const loadingConversations = useChatStore((state) => state.loadingConversations);
  const archivedConversationIds = useChatStore((state) => state.archivedConversationIds);
  const archiveConversation = useChatStore((state) => state.archiveConversation);
  const unarchiveConversation = useChatStore((state) => state.unarchiveConversation);
  const [query, setQuery] = useState("");
  const [showArchivedOnly, setShowArchivedOnly] = useState(false);

  const filteredConversations = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return conversations.filter((conversation) => {
      const matchesArchive = showArchivedOnly
        ? archivedConversationIds.includes(conversation.id)
        : !archivedConversationIds.includes(conversation.id);
      const matchesQuery =
        !normalized ||
        conversation.username.toLowerCase().includes(normalized) ||
        conversation.lastMessage.toLowerCase().includes(normalized);

      return matchesArchive && matchesQuery;
    });
  }, [archivedConversationIds, conversations, query, showArchivedOnly]);

  return (
    <aside className="flex h-full flex-col rounded-xl border border-border bg-sidebar shadow-soft">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-3">
        <Logo compact={mobile} />
        <div className="flex items-center gap-2">
          <Link href="/dashboard" aria-label="Open dashboard">
            <Button variant="ghost" size="icon">
              <Settings2 className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="border-b border-border px-2.5 py-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search chats" className="pl-11" />
        </div>
        <button
          type="button"
          onClick={() => setShowArchivedOnly((value) => !value)}
          className={`mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
            showArchivedOnly ? "bg-primary/12 text-foreground" : "text-secondary hover:bg-background"
          }`}
        >
          <Archive className="h-4 w-4" />
          {showArchivedOnly ? "Showing archived" : "Archived"}
        </button>
      </div>

      <div className="scrollbar-thin flex-1 space-y-1 overflow-y-auto px-2 py-2">
        {loadingConversations ? (
          <div className="space-y-3 px-1 py-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3 rounded-lg px-2.5 py-2">
                <Skeleton className="h-11 w-11 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-44" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredConversations.length ? (
          filteredConversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              active={conversation.id === activeConversationId}
              onClick={async () => {
                await setActiveConversation(conversation.id);
                onConversationSelect?.();
              }}
              archivedView={showArchivedOnly}
              onToggleArchive={() =>
                showArchivedOnly ? unarchiveConversation(conversation.id) : archiveConversation(conversation.id)
              }
            />
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-border p-3 text-sm text-secondary">No conversations found.</div>
        )}
      </div>

    </aside>
  );
}
