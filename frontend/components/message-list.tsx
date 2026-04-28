"use client";

import { useEffect, useRef } from "react";
import type { Message, TypingState } from "@/types/chat";
import { MessageBubble } from "./message-bubble";

export function MessageList({
  messages,
  currentUserId,
  typing,
  selectedMessageIds,
  selectionMode,
  onToggleSelect
}: {
  messages: Message[];
  currentUserId?: string;
  typing: TypingState | null;
  selectedMessageIds: string[];
  selectionMode: boolean;
  onToggleSelect: (messageId: string, checked: boolean) => void;
}) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="scrollbar-thin flex-1 space-y-2.5 overflow-y-auto px-3 py-3">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
          isOwn={message.senderId === currentUserId}
          selected={selectedMessageIds.includes(message.id)}
          selectionMode={selectionMode}
          onToggleSelect={(checked) => onToggleSelect(message.id, checked)}
        />
      ))}
      {typing?.isTyping && typing.userId !== currentUserId ? <p className="text-sm text-secondary">{typing.username} is typing...</p> : null}
      <div ref={bottomRef} />
    </div>
  );
}
