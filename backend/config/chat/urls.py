from django.urls import path

from .views import (
    BlockDeleteView,
    BlockListCreateView,
    ConversationListCreateView,
    ConversationMessagesView,
    ReportCreateView,
)


urlpatterns = [
    path("conversations/", ConversationListCreateView.as_view(), name="conversation-list-create"),
    path(
        "conversations/<uuid:conversation_id>/messages/",
        ConversationMessagesView.as_view(),
        name="conversation-messages",
    ),
    path("blocks/", BlockListCreateView.as_view(), name="block-list-create"),
    path("blocks/<int:user_id>/", BlockDeleteView.as_view(), name="block-delete"),
    path("reports/", ReportCreateView.as_view(), name="report-create"),
]
