from django.db.models import Q
from rest_framework import serializers

from .models import Block, Conversation, Message, Report


class MessageSerializer(serializers.ModelSerializer):
    conversation = serializers.UUIDField(source="conversation_id", read_only=True)
    sender = serializers.IntegerField(source="sender_id", read_only=True)
    sender_username = serializers.CharField(source="sender.username", read_only=True)

    class Meta:
        model = Message
        fields = [
            "id",
            "conversation",
            "sender",
            "sender_username",
            "content",
            "is_read",
            "created_at",
        ]


class ConversationCreateSerializer(serializers.Serializer):
    user_id = serializers.IntegerField()

    def validate_user_id(self, value):
        request = self.context["request"]
        if value == request.user.id:
            raise serializers.ValidationError("You cannot create a conversation with yourself.")

        if not request.user.__class__.objects.filter(id=value).exists():
            raise serializers.ValidationError("User not found.")

        return value


class ConversationSerializer(serializers.ModelSerializer):
    participant_id = serializers.SerializerMethodField()
    participant_username = serializers.SerializerMethodField()
    participant_avatar = serializers.SerializerMethodField()
    participant_bio = serializers.SerializerMethodField()
    participant_is_online = serializers.SerializerMethodField()
    participant_last_seen = serializers.SerializerMethodField()
    last_message = serializers.SerializerMethodField()
    last_message_at = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = [
            "id",
            "created_at",
            "participant_id",
            "participant_username",
            "participant_avatar",
            "participant_bio",
            "participant_is_online",
            "participant_last_seen",
            "last_message",
            "last_message_at",
            "unread_count",
        ]

    def _get_participant(self, obj):
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return None
        return obj.user2 if obj.user1_id == request.user.id else obj.user1

    def get_participant_id(self, obj):
        participant = self._get_participant(obj)
        return participant.id if participant else None

    def get_participant_username(self, obj):
        participant = self._get_participant(obj)
        return participant.username if participant else None

    def get_participant_avatar(self, obj):
        participant = self._get_participant(obj)
        return participant.avatar if participant else None

    def get_participant_bio(self, obj):
        participant = self._get_participant(obj)
        return participant.bio if participant else None

    def get_participant_is_online(self, obj):
        participant = self._get_participant(obj)
        return participant.is_online if participant else False

    def get_participant_last_seen(self, obj):
        participant = self._get_participant(obj)
        return participant.last_seen if participant else None

    def get_last_message(self, obj):
        last_message = obj.messages.select_related("sender").order_by("-created_at").first()
        return MessageSerializer(last_message).data if last_message else None

    def get_last_message_at(self, obj):
        last_message = obj.messages.order_by("-created_at").only("created_at").first()
        return last_message.created_at if last_message else None

    def get_unread_count(self, obj):
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return 0

        return obj.messages.filter(~Q(sender=request.user), is_read=False).count()


class BlockSerializer(serializers.ModelSerializer):
    blocked_user_id = serializers.IntegerField(write_only=True)
    blocked = serializers.IntegerField(source="blocked_id", read_only=True)

    class Meta:
        model = Block
        fields = ["id", "blocked", "blocked_user_id"]
        read_only_fields = ["id", "blocked"]

    def validate_blocked_user_id(self, value):
        request = self.context["request"]
        user_model = request.user.__class__

        if value == request.user.id:
            raise serializers.ValidationError("You cannot block yourself.")

        if not user_model.objects.filter(id=value).exists():
            raise serializers.ValidationError("User not found.")

        return value

    def create(self, validated_data):
        block, _ = Block.objects.get_or_create(
            blocker=self.context["request"].user,
            blocked_id=validated_data["blocked_user_id"],
        )
        return block


class ReportSerializer(serializers.ModelSerializer):
    message_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Report
        fields = ["id", "message_id", "reason", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_message_id(self, value):
        request = self.context["request"]
        message = Message.objects.filter(id=value).select_related("conversation").first()

        if not message:
            raise serializers.ValidationError("Message not found.")

        if request.user.id not in {message.conversation.user1_id, message.conversation.user2_id}:
            raise serializers.ValidationError("You do not have access to this message.")

        self.context["message"] = message
        return value

    def create(self, validated_data):
        return Report.objects.create(
            reporter=self.context["request"].user,
            message=self.context["message"],
            reason=validated_data["reason"],
        )
