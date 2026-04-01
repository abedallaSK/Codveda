import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import {
  X,
  Clock,
  Users,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";

export default function RecipeDetail({ recipe, onClose }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  if (!recipe) return null;

  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
  };

  const images = (recipe.images && recipe.images.length > 0) ? recipe.images : [];
  
  const handlePrev = () => {
    setCurrentImageIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = () => {
    setCurrentImageIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/60 backdrop-blur-md animate-fade-in`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`w-full max-w-4xl max-h-[95vh] ${colors.bg} rounded-3xl overflow-hidden shadow-2xl flex flex-col animate-zoom-in`}
      >
        {/* Header Ribbon */}
        <div className={`px-6 py-4 border-b ${colors.border} flex justify-between items-center z-10 sticky top-0 ${colors.bg}`}>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-500 rounded-full border border-indigo-500/20`}>
              {recipe.type_display || recipe.type}
            </span>
            <span className={`text-xs font-bold uppercase tracking-widest ${colors.textMuted}`}>
              {t("common.difficulty_" + (recipe.difficulty || "easy"))}
            </span>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${colors.text} hover:rotate-90 transition-transform`}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Hero / Image Carousel */}
          <div className="relative w-full h-[40vh] sm:h-[50vh] bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
            {images.length > 0 ? (
              <>
                <img
                  src={images[currentImageIdx]}
                  alt={`${recipe.name} view ${currentImageIdx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur shadow-lg transition-all"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur shadow-lg transition-all"
                    >
                      <ChevronRight size={24} />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {images.map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 rounded-full transition-all ${currentImageIdx === i ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <ChefHat size={64} className={`${colors.textMuted} opacity-20`} />
            )}
            
            {/* Gradient Overlay for Title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full p-8 text-white">
              <h1 className="text-3xl sm:text-4xl font-black mb-4 drop-shadow-lg tracking-tight">
                {recipe.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1.5 drop-shadow">
                  <Clock size={16} className="text-indigo-300" />
                  <span>{recipe.total_time || (recipe.prep_time + recipe.cook_time)}m total</span>
                </div>
                <div className="flex items-center gap-1.5 drop-shadow">
                  <Users size={16} className="text-emerald-300" />
                  <span>{recipe.servings} servings</span>
                </div>
                {recipe.calories && (
                  <div className="flex items-center gap-1.5 drop-shadow">
                    <Flame size={16} className="text-orange-400" />
                    <span>{recipe.calories} kcal</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Details Split Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
            {/* Left Col: Ingredients */}
            <div className="md:col-span-1 space-y-6">
              <div>
                <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${colors.text}`}>
                  <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">🥗</span>
                  {t("form.label_ingredients") || "Ingredients"}
                </h3>
                <ul className="space-y-3">
                  {recipe.ingredients.split("\n").filter(i => i.trim()).map((ing, i) => (
                    <li key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${colors.border} ${colors.bgAlt} shadow-sm text-sm ${colors.text}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                      <span className="leading-relaxed">{ing.replace("-", "").trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Col: Instructions */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${colors.text}`}>
                  <span className="p-2 rounded-xl bg-amber-500/10 text-amber-500">🧑‍🍳</span>
                  {t("form.label_instructions") || "Instructions"}
                </h3>
                <div className="space-y-4">
                  {recipe.description.split("\n").filter(d => d.trim()).map((step, i) => {
                    const cleanedStep = step.replace(/^\d+\.\s*/, '').trim();
                    return (
                      <div key={i} className={`p-4 rounded-2xl ${colors.bgAlt} border ${colors.border} flex gap-4 shadow-sm`}>
                        <div className={`w-8 h-8 rounded-full flex-shrink-0 bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-sm border border-indigo-500/20`}>
                          {i + 1}
                        </div>
                        <p className={`text-sm ${colors.text} leading-relaxed pt-1`}>
                          {cleanedStep}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
