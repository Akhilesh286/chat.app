import type { Conversation, Message, SearchUserResult, User } from "@/types/chat";

const now = Date.now();

export const mockCurrentUser: User = {
  id: "me",
  username: "Ava Brooks",
  email: "ava@pulsechat.dev",
  bio: "Shipping polished product interfaces with a bias for clarity."
};

export const mockUsers: SearchUserResult[] = [
  { id: "u1", username: "Maya Chen", bio: "Design systems and coffee." },
  { id: "u2", username: "Noah Carter", bio: "Backend and infra." },
  { id: "u3", username: "Elena Park", bio: "Product notes, always open." },
  { id: "u4", username: "Jordan Lee", bio: "Realtime APIs and sockets." }
];

export const mockConversations: Conversation[] = [
  {
    id: "c1",
    username: "Maya Chen",
    participantId: "u1",
    lastMessage: "The new onboarding copy reads much better now.",
    lastMessageAt: new Date(now - 1000 * 60 * 12).toISOString(),
    unreadCount: 2
  },
  {
    id: "c2",
    username: "Noah Carter",
    participantId: "u2",
    lastMessage: "WebSocket reconnect logic is ready for review.",
    lastMessageAt: new Date(now - 1000 * 60 * 58).toISOString(),
    unreadCount: 0
  },
  {
    id: "c3",
    username: "Elena Park",
    participantId: "u3",
    lastMessage: "Can you push the profile polish before standup?",
    lastMessageAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
    unreadCount: 1
  }
];

export const mockMessages: Record<string, Message[]> = {
  c1: [
    {
      id: "m1",
      conversationId: "c1",
      senderId: "u1",
      text: "Morning. I pushed a fresh pass on the onboarding visuals.",
      createdAt: new Date(now - 1000 * 60 * 35).toISOString(),
      status: "sent"
    },
    {
      id: "m2",
      conversationId: "c1",
      senderId: "me",
      text: "Looks sharper. I especially like the lighter spacing and the tighter card hierarchy.",
      createdAt: new Date(now - 1000 * 60 * 25).toISOString(),
      status: "sent"
    },
    {
      id: "m3",
      conversationId: "c1",
      senderId: "u1",
      text: "The new onboarding copy reads much better now.",
      createdAt: new Date(now - 1000 * 60 * 12).toISOString(),
      status: "sent"
    }
  ],
  c2: [
    {
      id: "m4",
      conversationId: "c2",
      senderId: "u2",
      text: "WebSocket reconnect logic is ready for review.",
      createdAt: new Date(now - 1000 * 60 * 58).toISOString(),
      status: "sent"
    },
    {
      id: "m5",
      conversationId: "c2",
      senderId: "me",
      text: "Perfect. I’ll validate it against the mobile navigation flow next.",
      createdAt: new Date(now - 1000 * 60 * 48).toISOString(),
      status: "sent"
    }
  ],
  c3: [
    {
      id: "m6",
      conversationId: "c3",
      senderId: "u3",
      text: "Can you push the profile polish before standup?",
      createdAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
      status: "sent"
    }
  ]
};

export const mockOnlineUsers = ["u1", "u4"];
