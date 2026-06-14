from django.contrib import admin
from .models import AbstractUser, User
# Register your models here.

def get_all_fields(model):
    return [field.name for field in model._meta.fields]


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = get_all_fields(User)
