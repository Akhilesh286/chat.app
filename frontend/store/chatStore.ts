import { create } from "zustand";
import { getConversations, getMe, getMessages, postMessage, updateMe } from "@/lib/api";
import { mockOnlineUsers } from "@/lib/mock-data";
import type { Conversation, Message, TypingState, User } from "@/types/chat";

type MessageMap = Record<string, Message[]>;

interface ChatStore {
  currentUser: User | null;
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: MessageMap;
  onlineUsers: string[];
  typing: TypingState | null;
  archivedConversationIds: string[];
  loadingConversations: boolean;
  loadingMessages: boolean;
  loadInitialData: () => Promise<void>;
  setActiveConversation: (conversationId: string) => Promise<void>;
  sendMessage: (text: string) => Promise<void>;
  receiveMessage: (message: Message) => void;
  setTyping: (typing: TypingState | null) => void;
  updateProfile: (payload: Partial<User>) => Promise<void>;
  deleteMessage: (conversationId: string, messageId: string, mode: "me" | "both") => void;
  archiveConversation: (conversationId: string) => void;
  unarchiveConversation: (conversationId: string) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  currentUser: null,
  conversations: [],
  activeConversationId: null,
  messages: {},
  onlineUsers: mockOnlineUsers,
  typing: null,
  archivedConversationIds: [],
  loadingConversations: false,
  loadingMessages: false,
  async loadInitialData() {
    if (get().conversations.length && get().currentUser) {
      return;
    }

    set({ loadingConversations: true });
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
  },
  async setActiveConversation(conversationId) {
    if (get().messages[conversationId]) {
      set({ activeConversationId: conversationId, typing: null });
      return;
    }

    set({ activeConversationId: conversationId, loadingMessages: true, typing: null });
    const conversationMessages = await getMessages(conversationId);
    set((state) => ({
      activeConversationId: conversationId,
      loadingMessages: false,
      messages: {
        ...state.messages,
        [conversationId]: conversationMessages
      }
    }));
  },
  async sendMessage(text) {
    const activeConversationId = get().activeConversationId;
    const currentUser = get().currentUser;

    if (!activeConversationId || !currentUser || !text.trim()) {
      return;
    }

    const optimistic: Message = {
      id: crypto.randomUUID(),
      conversationId: activeConversationId,
      senderId: currentUser.id,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      status: "sending"
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [activeConversationId]: [...(state.messages[activeConversationId] ?? []), optimistic]
      },
      typing: null,
      conversations: state.conversations.map((conversation) =>
        conversation.id === activeConversationId
          ? { ...conversation, lastMessage: optimistic.text, lastMessageAt: optimistic.createdAt, unreadCount: 0 }
          : conversation
      )
    }));

    const saved = await postMessage({
      conversationId: activeConversationId,
      senderId: currentUser.id,
      text: optimistic.text
    });

    set((state) => ({
      messages: {
        ...state.messages,
        [activeConversationId]: (state.messages[activeConversationId] ?? []).map((message) =>
          message.id === optimistic.id ? saved : message
        )
      }
    }));
  },
  receiveMessage(message) {
    set((state) => ({
      messages: {
        ...state.messages,
        [message.conversationId]: [...(state.messages[message.conversationId] ?? []), message]
      },
      conversations: state.conversations.map((conversation) =>
        conversation.id === message.conversationId
          ? {
              ...conversation,
              lastMessage: message.text,
              lastMessageAt: message.createdAt,
              unreadCount:
                state.activeConversationId === message.conversationId ? conversation.unreadCount : conversation.unreadCount + 1
            }
          : conversation
      )
    }));
  },
  setTyping(typing) {
    set({ typing });
  },
  async updateProfile(payload) {
    const currentUser = await updateMe(payload);
    set({ currentUser });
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
