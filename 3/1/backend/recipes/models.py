from django.db import models


class Recipe(models.Model):
    RECIPE_TYPES = [
        ('salad', 'Salad'),
        ('dessert', 'Dessert'),
        ('main', 'Main Course'),
        ('soup', 'Soup'),
        ('appetizer', 'Appetizer'),
        ('drink', 'Drink'),
        ('breakfast', 'Breakfast'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=200)
    type = models.CharField(max_length=50, choices=RECIPE_TYPES, default='other')
    prep_time = models.PositiveIntegerField(help_text='Preparation time in minutes')
    cook_time = models.PositiveIntegerField(help_text='Cooking time in minutes', default=0)
    servings = models.PositiveIntegerField(default=1)
    ingredients = models.TextField(help_text='List ingredients, one per line')
    description = models.TextField(help_text='Step-by-step instructions')
    images = models.JSONField(default=list, blank=True)
    difficulty = models.CharField(
        max_length=20,
        choices=[('easy', 'Easy'), ('medium', 'Medium'), ('hard', 'Hard')],
        default='easy'
    )
    calories = models.PositiveIntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.get_type_display()})"

    @property
    def total_time(self):
        return self.prep_time + self.cook_time
