import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "@/lib/auth";
import type { Conversation, Message, SearchUserResult, User } from "@/types/chat";

type AuthResponse = {
  user: BackendProfileUser;
  access: string;
  refresh: string;
};

type BackendProfileUser = {
  id: number | string;
  username: string;
  email: string;
  avatar?: string | null;
  bio?: string;
  is_online?: boolean;
  last_seen?: string | null;
};

type BackendSearchUser = {
  id: number | string;
  username: string;
  avatar?: string | null;
  bio?: string;
  is_online?: boolean;
  last_seen?: string | null;
};

type BackendConversation = {
  id: string;
  created_at: string;
  participant_id: number | string;
  participant_username: string;
  participant_avatar?: string | null;
  participant_bio?: string;
  participant_is_online?: boolean;
  participant_last_seen?: string | null;
  last_message?: BackendMessage | null;
  last_message_at?: string | null;
  unread_count: number;
};

type BackendMessage = {
  id: number | string;
  conversation: string;
  sender: number | string;
  sender_username?: string;
  content: string;
  is_read?: boolean;
  created_at: string;
};

export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

const API_ORIGIN = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
const API_BASE_URL = `${API_ORIGIN.replace(/\/$/, "")}/api`;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/login/") ||
      originalRequest.url?.includes("/auth/register/") ||
      originalRequest.url?.includes("/auth/refresh/")
    ) {
      return Promise.reject(error);
    }

    const refresh = getRefreshToken();
    if (!refresh) {
      clearTokens();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const response = await axios.post<{ access: string }>(`${API_BASE_URL}/auth/refresh/`, { refresh });
      setTokens({ access: response.data.access, refresh });
      originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
      return apiClient(originalRequest);
    } catch (refreshError) {
      clearTokens();
      return Promise.reject(refreshError);
    }
  }
);

function mapUser(user: BackendProfileUser): User {
  return {
    id: String(user.id),
    username: user.username,
    email: user.email,
    avatar: user.avatar ?? undefined,
    bio: user.bio ?? "",
    isOnline: Boolean(user.is_online),
    lastSeen: user.last_seen ?? null
  };
}

function mapSearchUser(user: BackendSearchUser): SearchUserResult {
  return {
    id: String(user.id),
    username: user.username,
    avatar: user.avatar ?? undefined,
    bio: user.bio ?? "",
    isOnline: Boolean(user.is_online),
    lastSeen: user.last_seen ?? null
  };
}

function mapConversation(conversation: BackendConversation): Conversation {
  return {
    id: conversation.id,
    username: conversation.participant_username,
    avatar: conversation.participant_avatar ?? undefined,
    lastMessage: conversation.last_message?.content ?? "No messages yet",
    lastMessageAt: conversation.last_message_at ?? conversation.created_at,
    unreadCount: conversation.unread_count,
    participantId: String(conversation.participant_id),
    isOnline: Boolean(conversation.participant_is_online),
    lastSeen: conversation.participant_last_seen ?? null
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isBackendSearchUser(value: unknown): value is BackendSearchUser {
  if (!isRecord(value)) {
    return false;
  }

  return (
    (typeof value.id === "number" || typeof value.id === "string") &&
    typeof value.username === "string" &&
    (value.avatar === undefined || value.avatar === null || typeof value.avatar === "string") &&
    (value.bio === undefined || value.bio === null || typeof value.bio === "string") &&
    (value.is_online === undefined || typeof value.is_online === "boolean") &&
    (value.last_seen === undefined || value.last_seen === null || typeof value.last_seen === "string")
  );
}

function isPaginatedResponse<T>(
  value: unknown,
  itemGuard: (item: unknown) => item is T
): value is PaginatedResponse<T> {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.count === "number" &&
    (value.next === null || typeof value.next === "string") &&
    (value.previous === null || typeof value.previous === "string") &&
    Array.isArray(value.results) &&
    value.results.every(itemGuard)
  );
}

export function mapMessage(message: BackendMessage): Message {
  return {
    id: String(message.id),
    conversationId: message.conversation,
    senderId: String(message.sender),
    senderUsername: message.sender_username,
    text: message.content,
    createdAt: message.created_at,
    status: "sent",
    isRead: Boolean(message.is_read)
  };
}

export async function login(payload: { username: string; password: string }): Promise<User> {
  const { data } = await apiClient.post<AuthResponse>("/auth/login/", payload);
  setTokens({ access: data.access, refresh: data.refresh });
  return mapUser(data.user);
}

export async function register(payload: { username: string; email: string; password: string }): Promise<User> {
  const { data } = await apiClient.post<AuthResponse>("/auth/register/", payload);
  setTokens({ access: data.access, refresh: data.refresh });
  return mapUser(data.user);
}

export function logout() {
  clearTokens();
}

export async function getConversations(): Promise<Conversation[]> {
  const { data } = await apiClient.get<BackendConversation[]>("/conversations/");
  return data.map(mapConversation);
}

export async function createConversation(userId: string): Promise<Conversation> {
  const { data } = await apiClient.post<BackendConversation>("/conversations/", { user_id: Number(userId) });
  return mapConversation(data);
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  const { data } = await apiClient.get<PaginatedResponse<BackendMessage>>(`/conversations/${conversationId}/messages/`);
  return data.results.map(mapMessage);
}

export async function searchUsers(query: string): Promise<SearchUserResult[]> {
  const { data } = await apiClient.get<unknown>("/users/search/", {
    params: { q: query }
  });

  if (!isPaginatedResponse(data, isBackendSearchUser)) {
    throw new Error("Unexpected user search response format.");
  }

  return data.results.map(mapSearchUser);
}

export async function getMe(): Promise<User> {
  const { data } = await apiClient.get<BackendProfileUser>("/users/me/");
  return mapUser(data);
}

export async function updateMe(payload: Partial<User>): Promise<User> {
  const { data } = await apiClient.put<BackendProfileUser>("/users/me/", {
    username: payload.username,
    email: payload.email,
    avatar: payload.avatar,
    bio: payload.bio
  });
  return mapUser(data);
}
