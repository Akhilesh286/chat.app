export type Presence = "online" | "offline";

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  isOnline?: boolean;
  lastSeen?: string | null;
}

export interface Conversation {
  id: string;
  username: string;
  avatar?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  participantId: string;
  isOnline?: boolean;
  lastSeen?: string | null;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderUsername?: string;
  text: string;
  createdAt: string;
  status?: "sending" | "sent";
  isRead?: boolean;
}

export interface SearchUserResult {
  id: string;
  username: string;
  avatar?: string;
  bio?: string;
  isOnline?: boolean;
  lastSeen?: string | null;
}

export interface TypingState {
  conversationId: string;
  userId: string;
  username: string;
  isTyping: boolean;
}
