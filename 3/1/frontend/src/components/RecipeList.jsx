import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Search, Filter, ChefHat } from "lucide-react";
import RecipeCard from "./RecipeCard";

export default function RecipeList({
  recipes,
  loading,
  onEdit,
  onDelete,
  viewMode,
  favorites,
  onToggleFavorite,
}) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    skeletonBg: isDark ? "bg-gray-700" : "bg-gray-200",
  };

  // Loading skeleton component
  const SkeletonCard = () => (
    <div
      className={`rounded-2xl ${colors.bgAlt} border ${colors.border} overflow-hidden animate-pulse`}
    >
      <div className={`h-44 ${colors.skeletonBg} rounded-none`} />
      <div className="p-4 space-y-3">
        <div className={`h-5 w-3/4 ${colors.skeletonBg} rounded`} />
        <div className={`h-3 w-full ${colors.skeletonBg} rounded`} />
        <div className={`h-3 w-1/2 ${colors.skeletonBg} rounded`} />
        <div className="flex gap-2 pt-2">
          <div className={`h-6 w-16 ${colors.skeletonBg} rounded-full`} />
          <div className={`h-6 w-16 ${colors.skeletonBg} rounded-full`} />
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div
        className={`flex flex-col items-center justify-center py-20 text-center animate-fade-in ${colors.bg}`}
      >
        <div className="text-6xl mb-4 opacity-10">🍳</div>
        <div className={`text-xl font-black ${colors.text} mb-2`}>
          No recipes found
        </div>
        <div className={`${colors.textMuted} text-sm max-w-xs mx-auto`}>
          Try adjusting your search or category filter, or add a delicious new
          recipe to your collection!
        </div>
        <button className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all hover:shadow-xl">
          <Search size={14} />
          Browse Recipes
        </button>
      </div>
    );
  }

  // List view layout
  if (viewMode === "list") {
    return (
      <div className="space-y-4">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onEdit={onEdit}
            onDelete={onDelete}
            listView
            isFav={favorites?.includes(recipe.id)}
            onToggleFav={() => onToggleFavorite(recipe.id)}
          />
        ))}
      </div>
    );
  }

  // Grid view layout
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {recipes.map((recipe, idx) => (
        <div
          key={recipe.id}
          style={{ animationDelay: `${idx * 50}ms` }}
          className="animate-fade-in animate-slide-up"
        >
          <RecipeCard
            recipe={recipe}
            onEdit={onEdit}
            onDelete={onDelete}
            isFav={favorites?.includes(recipe.id)}
            onToggleFav={() => onToggleFavorite(recipe.id)}
          />
        </div>
      ))}
    </div>
  );
}
