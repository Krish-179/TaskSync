from rest_framework import serializers
from .models import Review
from core.storage import get_signed_url


class GetReviewSerializer(serializers.ModelSerializer):
    createdAt = serializers.DateTimeField(source="created_at")

    class Meta:
        model = Review
        fields = (
            "id",
            "rating",
            "comment",
            "createdAt",
        )


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = [
            "rating",
            "comment",
        ]

    def validate_rating(self, value):
        if not 1 <= value <= 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value


class TestimonialSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    role = serializers.SerializerMethodField()
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = ["id", "rating", "comment", "name", "role", "avatar_url"]

    def get_name(self, obj):
        full_name = obj.given_by.get_full_name()
        return full_name if full_name else obj.given_by.username

    def get_role(self, obj):
        return (
            "Client" if obj.given_by.role == obj.given_by.Role.CLIENT else "Freelancer"
        )

    def get_avatar_url(self, obj):
        if obj.given_by.avatar_url:
            return get_signed_url(obj.given_by.avatar_url)
        return None
