import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Search, Filter, ChefHat } from "lucide-react";
import RecipeCard from "./RecipeCard";

export default function RecipeList({
  recipes,
  loading,
  onEdit,
  onView,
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
      <div className={`overflow-x-auto rounded-2xl border ${colors.border} ${colors.bgAlt} shadow-sm animate-fade-in`}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={`border-b ${colors.border} text-xs uppercase tracking-wider ${colors.textMuted} font-semibold`}>
              <th className="px-6 py-4">Image</th>
              <th className="px-6 py-4">Recipe Info</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4 text-center">Difficulty</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${colors.border}`}>
            {recipes.map((recipe) => (
              <tr key={recipe.id} className={`group hover:${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} transition-colors cursor-pointer`} onClick={() => onView && onView(recipe)}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`w-14 h-14 rounded-xl border ${colors.border} overflow-hidden flex-shrink-0 ${colors.skeletonBg}`}>
                    {recipe.images && recipe.images.length > 0 ? (
                      <img src={recipe.images[0]} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center opacity-30 text-2xl">🍲</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className={`font-bold text-base ${colors.text} truncate max-w-[200px] sm:max-w-xs group-hover:text-indigo-500 transition-colors`}>{recipe.name}</div>
                  <div className={`text-xs ${colors.textMuted} truncate max-w-[200px] sm:max-w-xs mt-1`}>{recipe.description || 'No description available.'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-indigo-500 bg-indigo-500/10`}>
                    {recipe.type_display || recipe.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm font-medium ${colors.text}`}>{(recipe.total_time || (recipe.prep_time + recipe.cook_time))} min</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className={`inline-flex items-center justify-center min-w-[70px] px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider border ${recipe.difficulty === 'easy' ? 'text-emerald-500 border-emerald-500/30' : recipe.difficulty === 'medium' ? 'text-amber-500 border-amber-500/30' : 'text-rose-500 border-rose-500/30'}`}>
                    {recipe.difficulty}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); onToggleFavorite(recipe.id); }}
                      className={`p-2 rounded-lg transition-colors ${favorites?.includes(recipe.id) ? 'text-rose-500 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20' : `${colors.textMuted} hover:${colors.text} hover:bg-gray-100 dark:hover:bg-gray-700`}`}
                      title={t('common.addFav')}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill={favorites?.includes(recipe.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onEdit(recipe); }}
                      className={`p-2 rounded-lg transition-colors text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20`}
                      title="Edit"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDelete(recipe); }}
                      className={`p-2 rounded-lg transition-colors text-red-500 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20`}
                      title={t('common.delete')}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
            onView={onView}
            onDelete={onDelete}
            isFav={favorites?.includes(recipe.id)}
            onToggleFav={() => onToggleFavorite(recipe.id)}
          />
        </div>
      ))}
    </div>
  );
}
