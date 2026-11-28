from django.urls import path

from . import views

urlpatterns = [
    path("", views.profile_view, name="profile"),
    path("avatar/", views.upload_avatar, name="upload_avatar"),
]
