import type { Message, TypingState } from "@/types/chat";

type SocketHandlers = {
  onMessage?: (message: Message) => void;
  onTyping?: (state: TypingState) => void;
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

    this.socket = new WebSocket(`ws://localhost:8000/ws/chat/${this.conversationId}`);

    this.socket.onopen = () => this.handlers.onStatusChange?.(true);
    this.socket.onclose = () => {
      this.handlers.onStatusChange?.(false);
      this.socket = null;
    };
    this.socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data) as { type: "message" | "typing"; data: Message | TypingState };
        if (payload.type === "message") {
          this.handlers.onMessage?.(payload.data as Message);
        }
        if (payload.type === "typing") {
          this.handlers.onTyping?.(payload.data as TypingState);
        }
      } catch {
        this.handlers.onStatusChange?.(false);
      }
    };
  }

  sendMessage(message: Message) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "message", data: message }));
    }
  }

  sendTyping(state: TypingState) {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type: "typing", data: state }));
    }
  }

  disconnect() {
    this.socket?.close();
    this.socket = null;
  }
}
