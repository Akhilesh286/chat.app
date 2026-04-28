export type Presence = "online" | "offline";

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface Conversation {
  id: string;
  username: string;
  avatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  participantId: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
  status?: "sending" | "sent";
}

export interface SearchUserResult {
  id: string;
  username: string;
  avatar?: string;
  bio?: string;
}

export interface TypingState {
  conversationId: string;
  userId: string;
  username: string;
  isTyping: boolean;
}
