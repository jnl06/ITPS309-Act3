from django.contrib import messages
from django.core.files.storage import default_storage
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST

from .forms import AvatarForm
from .models import Profile

POSTS = [
    {"when": "Yesterday", "likes": 120, "text": "Awit sa mga kabataan."},
]


def get_profile():
    profile, _ = Profile.objects.get_or_create(pk=1, defaults={
        "name": "Jose Rizal",
        "bio": "National hero of the Philippines. Doctor, writer, and reformer.",
        "works_at": "his clinic and school in Dapitan",
        "lives_in": "Dapitan, Zamboanga del Norte",
        "hometown": "Calamba, Laguna",
    })
    return profile


def profile_view(request):
    return render(request, "home.html", {"profile": get_profile(), "posts": POSTS})


@require_POST
def upload_avatar(request):
    profile = get_profile()
    old_name = profile.profile_picture.name
    form = AvatarForm(request.POST, request.FILES, instance=profile)
    if form.is_valid():
        form.save()
        if old_name and old_name != profile.profile_picture.name:
            default_storage.delete(old_name)  # remove the replaced file
        messages.success(request, "Profile picture updated.")
    else:
        messages.error(request, form.errors["profile_picture"][0])
    return redirect("profile")
