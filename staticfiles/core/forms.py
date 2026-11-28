from django import forms

from .models import Profile

MAX_BYTES = 5 * 1024 * 1024


class AvatarForm(forms.ModelForm):
    profile_picture = forms.ImageField(error_messages={
        "required": "Choose a photo first.",
        "invalid_image": "That file is not a valid image.",
    })

    class Meta:
        model = Profile
        fields = ["profile_picture"]

    def clean_profile_picture(self):
        photo = self.cleaned_data["profile_picture"]
        if photo.size > MAX_BYTES:
            raise forms.ValidationError("That photo is over 5 MB. Choose a smaller one.")
        return photo
