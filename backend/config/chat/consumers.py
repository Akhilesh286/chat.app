import json

from channels.db import database_sync_to_async
from channels.generic.websocket import AsyncWebsocketConsumer
from django.db.models import Q
from django.utils import timezone

from .models import Block, Conversation, Message


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.user = self.scope.get("user")
        if not self.user or not self.user.is_authenticated:
            await self.close(code=4001)
            return

        self.conversation_id = self.scope["url_route"]["kwargs"]["conversation_id"]
        self.room_group_name = f"chat_{self.conversation_id}"
        self.conversation = await self.get_conversation()

        if not self.conversation:
            await self.close(code=4004)
            return

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "room_group_name"):
            await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
        except json.JSONDecodeError:
            await self.send_json({"error": "Invalid payload."})
            return

        event_type = data.get("type")
        if event_type == "message":
            await self.handle_message(data)
            return
        if event_type == "typing":
            await self.handle_typing(data)
            return
        if event_type == "read":
            await self.handle_read(data)
            return

        await self.send_json({"error": "Unsupported event type."})

    async def handle_message(self, data):
        content = (data.get("content") or "").strip()
        if not content:
            await self.send_json({"error": "Message content is required."})
            return

        if await self.is_blocked():
            await self.send_json({"error": "Messaging is unavailable for this conversation."})
            return

        message = await self.create_message(content)

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "broadcast_event",
                "payload": {
                    "type": "message",
                    "message": message["message"],
                },
            },
        )

        if message["is_first_message"]:
            await self.channel_layer.group_send(
                f"user_{message['recipient_id']}",
                {
                    "type": "conversation_created",
                    "payload": message["conversation"],
                },
            )

    async def handle_typing(self, data):
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "broadcast_event",
                "payload": {
                    "type": "typing",
                    "user_id": self.user.id,
                    "is_typing": bool(data.get("is_typing")),
                },
            },
        )

    async def handle_read(self, data):
        message_id = data.get("message_id")
        if not message_id:
            await self.send_json({"error": "message_id is required."})
            return

        updated = await self.mark_message_read(message_id)
        if not updated:
            await self.send_json({"error": "Message not found."})
            return

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "broadcast_event",
                "payload": {
                    "type": "read",
                    "message_id": int(message_id),
                    "read_by": self.user.id,
                },
            },
        )

    async def broadcast_event(self, event):
        await self.send_json(event["payload"])

    async def send_json(self, payload):
        await self.send(text_data=json.dumps(payload, default=str))

    @database_sync_to_async
    def get_conversation(self):
        return Conversation.objects.filter(id=self.conversation_id).filter(
            Q(user1_id=self.user.id) | Q(user2_id=self.user.id)
        ).first()

    @database_sync_to_async
    def is_blocked(self):
        return Block.objects.filter(
            Q(blocker_id=self.conversation.user1_id, blocked_id=self.conversation.user2_id)
            | Q(blocker_id=self.conversation.user2_id, blocked_id=self.conversation.user1_id)
        ).exists()

    @database_sync_to_async
    def create_message(self, content):
        message = Message.objects.create(
            conversation=self.conversation,
            sender_id=self.user.id,
            content=content,
        )
        recipient = self.conversation.user2 if self.conversation.user1_id == self.user.id else self.conversation.user1
        is_first_message = Message.objects.filter(conversation=self.conversation).count() == 1

        return {
            "message": {
                "id": message.id,
                "conversation": str(message.conversation_id),
                "sender": message.sender_id,
                "sender_username": self.user.username,
                "content": message.content,
                "is_read": message.is_read,
                "created_at": message.created_at.isoformat(),
            },
            "is_first_message": is_first_message,
            "recipient_id": recipient.id,
            "conversation": {
                "id": str(self.conversation.id),
                "username": self.user.username,
                "avatar": self.user.avatar,
                "lastMessage": message.content,
                "lastMessageAt": message.created_at.isoformat(),
                "unreadCount": 1,
                "participantId": str(self.user.id),
                "isOnline": bool(self.user.is_online),
                "lastSeen": self.user.last_seen.isoformat() if self.user.last_seen else None,
            },
        }

    @database_sync_to_async
    def mark_message_read(self, message_id):
        updated = Message.objects.filter(
            id=message_id,
            conversation_id=self.conversation_id,
        ).exclude(sender_id=self.user.id).update(is_read=True)
        return updated > 0


class UserNotificationsConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.user = self.scope.get("user")
        if not self.user or not self.user.is_authenticated:
            await self.close(code=4001)
            return

        self.room_group_name = f"user_{self.user.id}"
        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()
        await self.set_user_presence(True)

    async def disconnect(self, close_code):
        if hasattr(self, "room_group_name"):
            await self.channel_layer.group_discard(self.room_group_name, self.channel_name)
        if getattr(self, "user", None) and self.user.is_authenticated:
            await self.set_user_presence(False)

    async def conversation_created(self, event):
        await self.send_json({
            "type": "conversation_created",
            "conversation": event["payload"],
        })

    async def send_json(self, payload):
        await self.send(text_data=json.dumps(payload, default=str))

    @database_sync_to_async
    def set_user_presence(self, is_online):
        self.user.is_online = is_online
        self.user.last_seen = None if is_online else timezone.now()
        self.user.save(update_fields=["is_online", "last_seen"])
