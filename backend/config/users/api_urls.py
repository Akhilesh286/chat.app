from django.urls import path

from .views import UserMeView, UserSearchView


urlpatterns = [
    path("me/", UserMeView.as_view(), name="user-me"),
    path("search/", UserSearchView.as_view(), name="user-search"),
]
