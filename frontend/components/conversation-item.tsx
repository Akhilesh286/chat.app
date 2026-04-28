"use client";

import { motion } from "framer-motion";
import { Archive, ArchiveRestore } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/ui/badge";
import { cn, formatConversationTime } from "@/lib/utils";
import type { Conversation } from "@/types/chat";

export function ConversationItem({
  conversation,
  active,
  onClick,
  archivedView,
  onToggleArchive
}: {
  conversation: Conversation;
  active: boolean;
  onClick: () => void;
  archivedView: boolean;
  onToggleArchive: () => void;
}) {
  return (
    <div className="group relative">
      <motion.button
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.16 }}
        onClick={onClick}
        className={cn(
          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 pr-10 text-left transition",
          active ? "bg-primary/12 shadow-card" : "hover:bg-foreground/[0.04]"
        )}
      >
        <Avatar name={conversation.username} className="h-12 w-12 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold">{conversation.username}</p>
            <span className="shrink-0 text-xs text-secondary">{formatConversationTime(conversation.lastMessageAt)}</span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <p className="truncate text-sm text-secondary">{conversation.lastMessage}</p>
            {conversation.unreadCount > 0 ? <Badge>{conversation.unreadCount}</Badge> : null}
          </div>
        </div>
      </motion.button>

      <button
        type="button"
        aria-label={`${archivedView ? "Unarchive" : "Archive"} chat with ${conversation.username}`}
        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-secondary opacity-0 transition hover:bg-rose-500/10 hover:text-rose-500 group-hover:opacity-100"
        onClick={(event) => {
          event.stopPropagation();
          onToggleArchive();
        }}
      >
        {archivedView ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
      </button>
    </div>
  );
}
