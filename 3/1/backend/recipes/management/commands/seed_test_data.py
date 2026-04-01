from django.core.management.base import BaseCommand
from recipes.models import Recipe

class Command(BaseCommand):
    help = 'Seeds the database with high-quality test recipes'

    def handle(self, *args, **kwargs):
        self.stdout.write('Clearing old recipes...')
        Recipe.objects.all().delete()
        
        self.stdout.write('Seeding new test data...')
        recipes = [
            {
                'name': 'Classic Margherita Pizza',
                'type': 'main',
                'prep_time': 20,
                'cook_time': 15,
                'servings': 2,
                'ingredients': '- Pizza dough\n- Tomato sauce\n- Fresh mozzarella cheese\n- Fresh basil leaves\n- Extra virgin olive oil\n- Salt and pepper to taste',
                'description': '1. Preheat your oven to its highest setting (usually 500°F or 260°C) with a pizza stone inside.\n2. Roll out the pizza dough on a floured surface to your desired thickness.\n3. Spread a thin layer of tomato sauce over the dough, leaving a small border for the crust.\n4. Tear the fresh mozzarella into pieces and distribute them evenly over the sauce.\n5. Carefully transfer the pizza to the preheated stone in the oven.\n6. Bake for 10-15 minutes, or until the crust is golden and the cheese is bubbly and slightly browned.\n7. Remove from the oven and immediately top with fresh basil leaves. Drizzle with a little olive oil before slicing and serving.',
                'images': [
                    'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1000&auto=format&fit=crop'
                ],
                'difficulty': 'medium',
                'calories': 800,
            },
            {
                'name': 'Gourmet Caesar Salad',
                'type': 'salad',
                'prep_time': 15,
                'cook_time': 0,
                'servings': 4,
                'ingredients': '- 2 large heads of Romaine lettuce\n- 1 cup homemade croutons\n- 1/2 cup freshly grated Parmesan cheese\n- 1/3 cup Caesar dressing\n- 1 tbsp fresh lemon juice\n- Anchovies (optional)',
                'description': '1. Wash, dry, and chop the Romaine lettuce into bite-sized pieces.\n2. In a large wooden salad bowl, add the chopped lettuce.\n3. Drizzle the Caesar dressing and lemon juice over the lettuce.\n4. Toss the salad gently until all leaves are evenly coated with the dressing.\n5. Add the homemade croutons and half of the Parmesan cheese. Toss again briefly.\n6. Serve immediately on chilled plates, garnished with the remaining Parmesan cheese and optional anchovies.',
                'images': [
                    'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop'
                ],
                'difficulty': 'easy',
                'calories': 350,
            },
            {
                'name': 'Ultimate Double Chocolate Cookies',
                'type': 'dessert',
                'prep_time': 15,
                'cook_time': 12,
                'servings': 24,
                'ingredients': '- 1 cup unsalted butter, softened\n- 1 cup white sugar\n- 1 cup packed brown sugar\n- 2 large eggs\n- 2 tsp pure vanilla extract\n- 3 cups all-purpose flour\n- 1 tsp baking soda\n- 1/2 tsp salt\n- 2 cups semi-sweet chocolate chips',
                'description': '1. Preheat oven to 375°F (190°C). Line two baking sheets with parchment paper.\n2. In a large bowl, cream together the softened butter, white sugar, and brown sugar until smooth and fluffy.\n3. Beat in the eggs one at a time, then stir in the vanilla extract.\n4. In a separate bowl, whisk together the flour, baking soda, and salt.\n5. Gradually stir the dry ingredients into the wet mixture until just combined.\n6. Fold in the chocolate chips.\n7. Drop by rounded spoonfuls onto the prepared baking sheets.\n8. Bake for 10 to 12 minutes in the preheated oven. The edges should be golden but the centers will still look soft.\n9. Let cool on the baking sheet for 5 minutes before transferring to wire racks to cool completely.',
                'images': [
                    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=1000&auto=format&fit=crop'
                ],
                'difficulty': 'easy',
                'calories': 180,
            },
            {
                'name': 'Creamy Tomato Basil Soup',
                'type': 'soup',
                'prep_time': 10,
                'cook_time': 35,
                'servings': 4,
                'ingredients': '- 2 cans (28 oz each) whole peeled tomatoes\n- 1/2 cup fresh basil leaves\n- 1/2 cup heavy cream\n- 1 medium onion, chopped\n- 3 cloves garlic, minced\n- 2 tbsp butter\n- 1 cup vegetable broth',
                'description': '1. Melt butter in a large pot over medium heat.\n2. Add chopped onions and sauté until translucent (about 5 mins).\n3. Add garlic and cook for 1 minute until fragrant.\n4. Pour in tomatoes and vegetable broth. Bring to a boil, then reduce heat and simmer for 20 mins.\n5. Stir in fresh basil leaves.\n6. Carefully blend the soup using an immersion blender until smooth.\n7. Stir in the heavy cream and simmer for an additional 5 mins. Do not let it boil.\n8. Season with salt and pepper to taste before serving.',
                'images': [
                    'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1000&auto=format&fit=crop'
                ],
                'difficulty': 'medium',
                'calories': 250,
            }
        ]
        
        for r in recipes:
            Recipe.objects.create(**r)
            
        self.stdout.write(self.style.SUCCESS('Successfully seeded database with %s recipes' % len(recipes)))
