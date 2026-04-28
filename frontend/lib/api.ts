import axios from "axios";
import { mockConversations, mockCurrentUser, mockMessages, mockUsers } from "@/lib/mock-data";
import { wait } from "@/lib/utils";
import type { Conversation, Message, SearchUserResult, User } from "@/types/chat";

export const apiClient = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 4000
});

async function mockResponse<T>(data: T, ms = 350) {
  await wait(ms);
  return data;
}

export async function getConversations(): Promise<Conversation[]> {
  return mockResponse([...mockConversations]);
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  return mockResponse([...(mockMessages[conversationId] ?? [])], 280);
}

export async function postMessage(payload: Pick<Message, "conversationId" | "senderId" | "text">): Promise<Message> {
  const message: Message = {
    id: crypto.randomUUID(),
    conversationId: payload.conversationId,
    senderId: payload.senderId,
    text: payload.text,
    createdAt: new Date().toISOString(),
    status: "sent"
  };

  return mockResponse(message, 180);
}

export async function searchUsers(query: string): Promise<SearchUserResult[]> {
  const normalized = query.trim().toLowerCase();
  const results = normalized
    ? mockUsers.filter((user) => user.username.toLowerCase().includes(normalized) || user.bio?.toLowerCase().includes(normalized))
    : [];

  return mockResponse(results, 250);
}

export async function getMe(): Promise<User> {
  return mockResponse({ ...mockCurrentUser }, 220);
}

export async function updateMe(payload: Partial<User>): Promise<User> {
  return mockResponse(
    {
      ...mockCurrentUser,
      ...payload
    },
    300
  );
}
