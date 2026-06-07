import { getAccessToken } from "@/lib/auth";
import { mapMessage } from "@/lib/api";
import type { Message } from "@/types/chat";

type SocketHandlers = {
  onMessage?: (message: Message) => void;
  onTyping?: (state: { userId: string; isTyping: boolean }) => void;
  onRead?: (payload: { messageId: string; readBy: string }) => void;
  onStatusChange?: (connected: boolean) => void;
};

export class ChatWebSocket {
  private socket: WebSocket | null = null;

  constructor(
    private readonly conversationId: string,
    private readonly handlers: SocketHandlers = {}
  ) {}

  connect() {
    if (typeof window === "undefined" || this.socket) {
      return;
    }

    const token = getAccessToken();
    if (!token) {
      this.handlers.onStatusChange?.(false);
      return;
    }

    const baseUrl = process.env.NEXT_PUBLIC_WS_BASE_URL ?? "ws://localhost:8000";
    const normalizedBaseUrl = baseUrl.replace(/\/$/, "");

    this.socket = new WebSocket(`${normalizedBaseUrl}/ws/chat/${this.conversationId}/?token=${encodeURIComponent(token)}`);

    this.socket.onopen = () => this.handlers.onStatusChange?.(true);
    this.socket.onclose = () => {
      this.handlers.onStatusChange?.(false);
      this.socket = null;
    };
    this.socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data) as
          | { type: "message"; message: unknown }
          | { type: "typing"; user_id: number | string; is_typing: boolean }
          | { type: "read"; message_id: number | string; read_by: number | string };

        if (payload.type === "message") {
          this.handlers.onMessage?.(mapMessage(payload.message as Parameters<typeof mapMessage>[0]));
        }
        if (payload.type === "typing") {
          this.handlers.onTyping?.({
            userId: String(payload.user_id),
            isTyping: payload.is_typing
          });
        }
        if (payload.type === "read") {
          this.handlers.onRead?.({
            messageId: String(payload.message_id),
            readBy: String(payload.read_by)
          });
        }
      } catch {
        this.handlers.onStatusChange?.(false);
      }
    };
  }

  sendMessage(content: string) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "message", content }));
    }
  }

  sendTyping(isTyping: boolean) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "typing", is_typing: isTyping }));
    }
  }

  sendReadReceipt(messageId: string) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "read", message_id: Number(messageId) }));
    }
  }

  disconnect() {
    this.socket?.close();
    this.socket = null;
  }
}
