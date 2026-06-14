import { create } from "zustand";
import { createConversation, getConversations, getMe, getMessages, logout, updateMe } from "@/lib/api";
import { hasSession } from "@/lib/auth";
import type { Conversation, Message, TypingState, User } from "@/types/chat";

type MessageMap = Record<string, Message[]>;

interface ChatStore {
  currentUser: User | null;
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: MessageMap;
  typing: TypingState | null;
  archivedConversationIds: string[];
  loadingConversations: boolean;
  loadingMessages: boolean;
  loadInitialData: () => Promise<void>;
  setActiveConversation: (conversationId: string) => Promise<void>;
  receiveMessage: (message: Message) => void;
  receiveConversation: (conversation: Conversation) => void;
  setTyping: (typing: TypingState | null) => void;
  updateProfile: (payload: Partial<User>) => Promise<void>;
  upsertCurrentUser: (user: User | null) => void;
  startConversation: (userId: string) => Promise<void>;
  markMessageRead: (messageId: string, readBy: string) => void;
  resetSession: () => void;
  deleteMessage: (conversationId: string, messageId: string, mode: "me" | "both") => void;
  archiveConversation: (conversationId: string) => void;
  unarchiveConversation: (conversationId: string) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  currentUser: null,
  conversations: [],
  activeConversationId: null,
  messages: {},
  typing: null,
  archivedConversationIds: [],
  loadingConversations: false,
  loadingMessages: false,
  async loadInitialData() {
    if (!hasSession()) {
      get().resetSession();
      return;
    }

    if (get().conversations.length && get().currentUser) {
      return;
    }

    set({ loadingConversations: true });
    try {
      const [currentUser, conversations] = await Promise.all([getMe(), getConversations()]);
      set({
        currentUser,
        conversations,
        activeConversationId: get().activeConversationId ?? conversations[0]?.id ?? null,
        loadingConversations: false
      });

      if (conversations[0]) {
        await get().setActiveConversation(conversations[0].id);
      }
    } catch {
      get().resetSession();
      set({ loadingConversations: false });
    }
  },
  async setActiveConversation(conversationId) {
    if (get().messages[conversationId]) {
      set((state) => ({
        activeConversationId: conversationId,
        typing: null,
        conversations: state.conversations.map((conversation) =>
          conversation.id === conversationId ? { ...conversation, unreadCount: 0 } : conversation
        )
      }));
      return;
    }

    set({ activeConversationId: conversationId, loadingMessages: true, typing: null });
    const conversationMessages = await getMessages(conversationId);
    set((state) => ({
      activeConversationId: conversationId,
      loadingMessages: false,
      conversations: state.conversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unreadCount: 0 } : conversation
      ),
      messages: {
        ...state.messages,
        [conversationId]: conversationMessages
      }
    }));
  },
  receiveMessage(message) {
    set((state) => ({
      messages: {
        ...state.messages,
        [message.conversationId]: (state.messages[message.conversationId] ?? []).some((current) => current.id === message.id)
          ? state.messages[message.conversationId]
          : [...(state.messages[message.conversationId] ?? []), message]
      },
      conversations: state.conversations.map((conversation) =>
        conversation.id === message.conversationId
          ? {
              ...conversation,
              lastMessage: message.text,
              lastMessageAt: message.createdAt,
              unreadCount:
                state.activeConversationId === message.conversationId || message.senderId === state.currentUser?.id
                  ? 0
                  : conversation.unreadCount + 1
            }
          : conversation
      )
    }));
  },
  receiveConversation(conversation) {
    set((state) => ({
      conversations: state.conversations.some((current) => current.id === conversation.id)
        ? [conversation, ...state.conversations.filter((current) => current.id !== conversation.id)]
        : [conversation, ...state.conversations]
    }));
  },
  setTyping(typing) {
    set({ typing });
  },
  async updateProfile(payload) {
    const currentUser = await updateMe(payload);
    set({ currentUser });
  },
  upsertCurrentUser(user) {
    set({ currentUser: user });
  },
  async startConversation(userId) {
    const conversation = await createConversation(userId);
    get().receiveConversation(conversation);
    await get().setActiveConversation(conversation.id);
  },
  markMessageRead(messageId, readBy) {
    set((state) => ({
      messages: Object.fromEntries(
        Object.entries(state.messages).map(([conversationId, conversationMessages]) => [
          conversationId,
          conversationMessages.map((message) =>
            message.id === messageId && message.senderId !== readBy ? { ...message, isRead: true } : message
          )
        ])
      )
    }));
  },
  resetSession() {
    logout();
    set({
      currentUser: null,
      conversations: [],
      activeConversationId: null,
      messages: {},
      typing: null,
      archivedConversationIds: [],
      loadingConversations: false,
      loadingMessages: false
    });
  },
  deleteMessage(conversationId, messageId) {
    set((state) => {
      const nextConversationMessages = (state.messages[conversationId] ?? []).filter((message) => message.id !== messageId);
      const nextMessages = {
        ...state.messages,
        [conversationId]: nextConversationMessages
      };
      const latestMessage = nextConversationMessages.at(-1);

      return {
        messages: nextMessages,
        conversations: state.conversations.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                lastMessage: latestMessage?.text ?? "No messages yet",
                lastMessageAt: latestMessage?.createdAt ?? conversation.lastMessageAt
              }
            : conversation
        )
      };
    });
  },
  archiveConversation(conversationId) {
    set((state) => ({
      archivedConversationIds: state.archivedConversationIds.includes(conversationId)
        ? state.archivedConversationIds
        : [...state.archivedConversationIds, conversationId],
      activeConversationId:
        state.activeConversationId === conversationId
          ? state.conversations.find((conversation) => !state.archivedConversationIds.includes(conversation.id) && conversation.id !== conversationId)?.id ?? null
          : state.activeConversationId
    }));
  },
  unarchiveConversation(conversationId) {
    set((state) => ({
      archivedConversationIds: state.archivedConversationIds.filter((id) => id !== conversationId)
    }));
  }
}));
