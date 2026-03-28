from rest_framework import serializers
from .models import Recipe


class RecipeSerializer(serializers.ModelSerializer):
    total_time = serializers.ReadOnlyField()
    type_display = serializers.SerializerMethodField()
    difficulty_display = serializers.SerializerMethodField()

    class Meta:
        model = Recipe
        fields = [
            'id',
            'name',
            'type',
            'type_display',
            'prep_time',
            'cook_time',
            'total_time',
            'servings',
            'ingredients',
            'description',
            'image_url',
            'difficulty',
            'difficulty_display',
            'calories',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'total_time']

    def get_type_display(self, obj):
        return obj.get_type_display()

    def get_difficulty_display(self, obj):
        return obj.get_difficulty_display()
