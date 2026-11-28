import os
import uuid

from django.db import models


def avatar_path(instance, filename):
    """Save uploads as media/avatars/<random>.<ext> so names never clash."""
    ext = os.path.splitext(filename)[1].lower()
    return f"avatars/{uuid.uuid4().hex}{ext}"


class Profile(models.Model):
    name = models.CharField(max_length=120)
    bio = models.CharField(max_length=101, blank=True)
    works_at = models.CharField(max_length=120, blank=True)
    lives_in = models.CharField(max_length=120, blank=True)
    hometown = models.CharField(max_length=120, blank=True)
    profile_picture = models.ImageField(upload_to=avatar_path, blank=True)

    def __str__(self):
        return self.name

    @property
    def initials(self):
        return "".join(w[0] for w in self.name.split()[:2]).upper()