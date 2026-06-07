from django.db.models import Q
from django.http import Http404
from rest_framework import permissions, status
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Block, Conversation
from .serializers import (
    BlockSerializer,
    ConversationCreateSerializer,
    ConversationSerializer,
    MessageSerializer,
    ReportSerializer,
)


class MessagePagination(PageNumberPagination):
    page_size = 20
    page_size_query_param = "page_size"
    max_page_size = 100


class ConversationListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        conversations = Conversation.objects.filter(
            Q(user1=request.user) | Q(user2=request.user)
        ).select_related("user1", "user2")
        serializer = ConversationSerializer(conversations, many=True, context={"request": request})
        return Response(serializer.data)

    def post(self, request):
        serializer = ConversationCreateSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)

        other_user_id = serializer.validated_data["user_id"]
        user1_id, user2_id = sorted([request.user.id, other_user_id])
        conversation, created = Conversation.objects.get_or_create(
            user1_id=user1_id,
            user2_id=user2_id,
        )
        response_serializer = ConversationSerializer(conversation, context={"request": request})
        return Response(
            response_serializer.data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class ConversationMessagesView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = MessagePagination

    def get(self, request, conversation_id):
        conversation = Conversation.objects.filter(
            id=conversation_id
        ).filter(
            Q(user1=request.user) | Q(user2=request.user)
        ).first()
        if not conversation:
            raise Http404

        paginator = self.pagination_class()
        queryset = conversation.messages.select_related("sender").all()
        page = paginator.paginate_queryset(queryset, request, view=self)
        serializer = MessageSerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)


class BlockListCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        blocks = Block.objects.filter(blocker=request.user)
        return Response(BlockSerializer(blocks, many=True).data)

    def post(self, request):
        serializer = BlockSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        block = serializer.save()
        return Response(BlockSerializer(block).data, status=status.HTTP_201_CREATED)


class BlockDeleteView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, user_id):
        deleted, _ = Block.objects.filter(blocker=request.user, blocked_id=user_id).delete()
        if not deleted:
            raise Http404
        return Response(status=status.HTTP_204_NO_CONTENT)


class ReportCreateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ReportSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        report = serializer.save()
        return Response(ReportSerializer(report).data, status=status.HTTP_201_CREATED)
