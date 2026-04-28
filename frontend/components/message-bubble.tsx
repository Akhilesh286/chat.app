"use client";

import { motion } from "framer-motion";
import { formatMessageTime } from "@/lib/utils";
import type { Message } from "@/types/chat";

export function MessageBubble({
  message,
  isOwn,
  selected,
  selectionMode,
  onToggleSelect
}: {
  message: Message;
  isOwn: boolean;
  selected: boolean;
  selectionMode: boolean;
  onToggleSelect: (checked: boolean) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`group flex ${isOwn ? "justify-end" : "justify-start"}`}
    >
      <div className={`flex max-w-[80%] flex-col ${isOwn ? "items-end" : "items-start"}`}>
        <div
          className={`w-full px-3.5 py-2.5 shadow-card ${
            isOwn ? "rounded-xl rounded-br-sm bg-primary text-white" : "rounded-xl rounded-bl-sm bg-sidebar text-foreground"
          }`}
        >
          <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
          <p className={`mt-2 text-[11px] ${isOwn ? "text-white/75" : "text-secondary"}`}>
            {formatMessageTime(message.createdAt)}
            {isOwn && message.status === "sending" ? " · Sending" : ""}
          </p>
        </div>
        <label
          className={`mt-1.5 inline-flex items-center gap-2 text-xs text-secondary transition ${
            selected || selectionMode ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          } ${isOwn ? "pr-1" : "pl-1"}`}
        >
          <input
            type="checkbox"
            checked={selected}
            onChange={(event) => onToggleSelect(event.target.checked)}
            className="h-3.5 w-3.5 rounded border-border accent-[var(--primary)]"
          />
          Select
        </label>
      </div>
    </motion.div>
  );
}
