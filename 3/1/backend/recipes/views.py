from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Recipe
from .serializers import RecipeSerializer


class RecipeViewSet(viewsets.ModelViewSet):
    """
    A viewset that provides CRUD operations for recipes.
    
    list:    GET  /api/recipes/
    create:  POST /api/recipes/
    retrieve:GET  /api/recipes/{id}/
    update:  PUT  /api/recipes/{id}/
    partial_update: PATCH /api/recipes/{id}/
    destroy: DELETE /api/recipes/{id}/
    
    Query params:
      ?type=salad        — filter by type
      ?search=chicken    — search name/description
      ?difficulty=easy   — filter by difficulty
    """
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer

    def get_queryset(self):
        queryset = Recipe.objects.all()
        
        # Filter by type
        recipe_type = self.request.query_params.get('type', None)
        if recipe_type and recipe_type != 'all':
            queryset = queryset.filter(type=recipe_type)

        # Filter by difficulty
        difficulty = self.request.query_params.get('difficulty', None)
        if difficulty and difficulty != 'all':
            queryset = queryset.filter(difficulty=difficulty)

        # Search by name or description
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search) |
                Q(ingredients__icontains=search)
            )

        return queryset

    @action(detail=False, methods=['get'])
    def types(self, request):
        """Return the list of available recipe types."""
        types = [
            {'value': value, 'label': label}
            for value, label in Recipe.RECIPE_TYPES
        ]
        return Response(types)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Return basic statistics."""
        from django.db.models import Count
        stats = Recipe.objects.values('type').annotate(count=Count('id'))
        total = Recipe.objects.count()
        return Response({
            'total': total,
            'by_type': list(stats)
        })
