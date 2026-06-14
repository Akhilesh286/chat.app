"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { hasSession } from "@/lib/auth";
import { ChatWebSocket, UserNotificationsWebSocket } from "@/lib/websocket";
import { useChatStore } from "@/store/chatStore";
import { ChatHeader } from "./chat-header";
import { ChatInput } from "./chat-input";
import { MessageList } from "./message-list";
import { Sidebar } from "./sidebar";
import { Skeleton } from "./ui/skeleton";
import { UserSearch } from "./user-search";

export function ChatShell() {
  const {
    currentUser,
    conversations,
    activeConversationId,
    messages,
    typing,
    loadingMessages,
    loadInitialData,
    receiveMessage,
    receiveConversation,
    setTyping,
    markMessageRead,
    deleteMessage
  } = useChatStore();
  const router = useRouter();
  const [mobileConversationOpen, setMobileConversationOpen] = useState(false);
  const [selectedMessageIds, setSelectedMessageIds] = useState<string[]>([]);
  const socketRef = useRef<ChatWebSocket | null>(null);
  const notificationSocketRef = useRef<UserNotificationsWebSocket | null>(null);

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeConversationId) ?? null,
    [activeConversationId, conversations]
  );

  useEffect(() => {
    if (!hasSession()) {
      router.replace("/login");
      return;
    }

    void loadInitialData();
  }, [loadInitialData, router]);

  useEffect(() => {
    if (!hasSession() || !currentUser) {
      notificationSocketRef.current?.disconnect();
      notificationSocketRef.current = null;
      return;
    }

    const socket = new UserNotificationsWebSocket({
      onConversationCreated: receiveConversation
    });

    socket.connect();
    notificationSocketRef.current = socket;

    return () => {
      socket.disconnect();
      notificationSocketRef.current = null;
    };
  }, [currentUser, receiveConversation]);

  useEffect(() => {
    if (!activeConversationId || !activeConversation || !currentUser) {
      return;
    }

    socketRef.current?.disconnect();

    const socket = new ChatWebSocket(activeConversationId, {
      onMessage: receiveMessage,
      onTyping: ({ userId, isTyping }) => {
        if (userId === currentUser.id) {
          return;
        }

        setTyping(
          isTyping
            ? {
                conversationId: activeConversationId,
                userId,
                username: activeConversation.username,
                isTyping: true
              }
            : null
        );
      },
      onRead: ({ messageId, readBy }) => markMessageRead(messageId, readBy)
    });

    socket.connect();
    socketRef.current = socket;

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [activeConversation, activeConversationId, currentUser, markMessageRead, receiveMessage, setTyping]);

  useEffect(() => {
    setSelectedMessageIds([]);
  }, [activeConversationId]);

  const activeMessages = activeConversationId ? messages[activeConversationId] ?? [] : [];
  const isOnline = Boolean(activeConversation?.isOnline);

  useEffect(() => {
    if (!currentUser || !socketRef.current) {
      return;
    }

    activeMessages
      .filter((message) => message.senderId !== currentUser.id && !message.isRead)
      .forEach((message) => {
        socketRef.current?.sendReadReceipt(message.id);
      });
  }, [activeMessages, currentUser]);

  return (
    <div className="mx-auto flex h-screen max-w-[1450px] gap-2 p-1.5 md:p-2">
      <motion.div
        initial={{ x: -14, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.18 }}
        className={`w-full md:block md:max-w-[370px] ${mobileConversationOpen ? "hidden md:block" : "block"}`}
      >
        <Sidebar onConversationSelect={() => setMobileConversationOpen(true)} />
      </motion.div>

      <AnimatePresence initial={false}>
        <motion.section
          key={activeConversationId ?? "empty"}
          initial={{ x: 14, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.18 }}
          className={`min-w-0 flex-1 ${mobileConversationOpen || activeConversation ? "flex" : "hidden"} md:flex`}
        >
          <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-border bg-background/85 shadow-soft backdrop-blur">
            {activeConversation ? (
              <>
                <ChatHeader
                  conversation={activeConversation}
                  online={isOnline}
                  onBack={() => setMobileConversationOpen(false)}
                  selectedCount={selectedMessageIds.length}
                  onClearSelection={() => setSelectedMessageIds([])}
                  onDeleteSelected={(mode) => {
                    if (!activeConversationId) {
                      return;
                    }

                    selectedMessageIds.forEach((messageId) => deleteMessage(activeConversationId, messageId, mode));
                    setSelectedMessageIds([]);
                  }}
                />
                {loadingMessages ? (
                  <div className="flex flex-1 flex-col gap-3 px-4 py-4">
                    <Skeleton className="h-18 w-2/3 rounded-xl" />
                    <Skeleton className="ml-auto h-20 w-3/5 rounded-xl" />
                    <Skeleton className="h-14 w-1/2 rounded-xl" />
                  </div>
                ) : (
                  <MessageList
                    messages={activeMessages}
                    currentUserId={currentUser?.id}
                    typing={typing}
                    selectedMessageIds={selectedMessageIds}
                    selectionMode={selectedMessageIds.length > 0}
                    onToggleSelect={(messageId, checked) => {
                      setSelectedMessageIds((current) =>
                        checked ? [...new Set([...current, messageId])] : current.filter((id) => id !== messageId)
                      );
                    }}
                  />
                )}
                <ChatInput
                  onSend={async (value) => {
                    socketRef.current?.sendMessage(value);
                  }}
                  onTyping={(value) => {
                    socketRef.current?.sendTyping(Boolean(value.trim()));
                    if (!value.trim()) {
                      setTyping(null);
                    }
                  }}
                />
              </>
            ) : (
              <div className="grid flex-1 place-items-center p-6">
                <div className="max-w-md text-center">
                  <h2 className="font-display text-3xl font-bold tracking-tight">Select a conversation</h2>
                  <p className="mt-3 text-sm leading-6 text-secondary">
                    Your messages will appear here. Search for teammates or open an existing thread.
                  </p>
                  <div className="mt-5 rounded-xl border border-border bg-sidebar p-3 text-left shadow-card">
                    <UserSearch />
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
