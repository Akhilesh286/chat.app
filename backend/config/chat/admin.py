from django.contrib import admin
from .models import Block, Conversation, Message, Report
# Register your models here.


def get_all_fields(model):
    return [field.name for field in model._meta.fields]


@admin.register(Block)
class BlockAdmin(admin.ModelAdmin):
    list_display = get_all_fields(Block)


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = get_all_fields(Conversation)


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = get_all_fields(Message)


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = get_all_fields(Report)