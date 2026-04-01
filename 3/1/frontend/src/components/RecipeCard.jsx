import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Heart, Edit, Trash2, Clock, Users, Star } from "lucide-react";

const TYPE_META = {
  salad: {
    emoji: "🥗",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/25",
  },
  dessert: {
    emoji: "🍰",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/25",
  },
  main: {
    emoji: "🍛",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/25",
  },
  soup: {
    emoji: "🍲",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/25",
  },
  appetizer: {
    emoji: "🥙",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/25",
  },
  drink: {
    emoji: "🥤",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/25",
  },
  breakfast: {
    emoji: "🥞",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/25",
  },
  other: {
    emoji: "🍽️",
    color: "text-gray-400",
    bg: "bg-gray-400/10",
    border: "border-gray-400/25",
  },
};

const DIFF = {
  easy: { label: "Easy", color: "text-emerald-500", bg: "bg-emerald-500" },
  medium: { label: "Medium", color: "text-amber-500", bg: "bg-amber-500" },
  hard: { label: "Hard", color: "text-red-500", bg: "bg-red-500" },
};

export default function RecipeCard({
  recipe,
  onEdit,
  onView,
  onDelete,
  listView = false,
  isFav,
  onToggleFav,
}) {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const meta = TYPE_META[recipe.type] || TYPE_META.other;
  const diff = DIFF[recipe.difficulty] || DIFF.easy;

  const formattedDate = new Date(recipe.created_at).toLocaleDateString(
    lang === "ar" ? "ar-EG" : "en-US",
    {
      month: "short",
      day: "numeric",
    },
  );

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    bgAlt2: isDark ? "bg-gray-700/50" : "bg-white/50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderLight: isDark ? "border-gray-700/50" : "border-gray-200/50",
    cardHover: isDark ? "hover:bg-gray-800" : "hover:bg-gray-50",
  };

  // Favorite button component
  const FavBtn = ({ className = "" }) => (
    <button
      className={`w-8 h-8 flex items-center justify-center rounded-lg backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${
        isFav
          ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600"
          : "bg-black/40 hover:bg-black/60 text-white"
      } ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        onToggleFav();
      }}
      title={isFav ? t("common.removeFav") : t("common.addFav")}
      aria-label={isFav ? t("common.removeFav") : t("common.addFav")}
      aria-pressed={isFav}
    >
      <Heart
        size={14}
        fill={isFav ? "currentColor" : "none"}
        strokeWidth={2.5}
      />
    </button>
  );

  // Action button component
  const ActionBtn = ({ icon: Icon, onClick, variant = "default", title }) => {
    const variants = {
      default: `${colors.bgAlt} ${colors.border} ${colors.text} hover:border-indigo-500`,
      edit: `${colors.bgAlt} ${colors.border} ${colors.text} hover:border-indigo-500`,
      delete: `${colors.bgAlt} ${colors.border} text-red-500 hover:border-red-500`,
      overlay:
        "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20",
    };

    return (
      <button
        className={`w-8 h-8 flex items-center justify-center rounded-lg shadow-xl transition-all hover:scale-105 active:scale-95 ${variants[variant]}`}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        title={title}
        aria-label={title}
      >
        <Icon size={14} strokeWidth={3} />
      </button>
    );
  };

  // List view layout
  if (listView) {
    return (
      <div
        onClick={() => onView && onView(recipe)}
        className={`flex items-center gap-4 p-4 rounded-2xl ${colors.bgAlt} border ${colors.border} hover:${colors.borderLight} hover:shadow-md transition-all group cursor-pointer animate-slide-in`}
      >
        {/* Thumbnail */}
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700 shadow-sm">
          {recipe.images && recipe.images.length > 0 ? (
            <img
              src={recipe.images[0]}
              alt={recipe.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div
              className={`w-full h-full flex items-center justify-center text-2xl ${colors.textMuted} opacity-30`}
            >
              {meta.emoji}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-bold text-sm ${colors.text} mb-1 truncate group-hover:text-indigo-600 transition-colors`}
          >
            {recipe.name}
          </h3>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${meta.bg} ${meta.color} ${meta.border} border`}
            >
              {recipe.type_display}
            </span>
            <span
              className={`flex items-center gap-1 text-[10px] ${colors.textMuted} font-bold uppercase tracking-widest`}
            >
              <Clock size={10} /> {recipe.total_time}m
            </span>
            <span
              className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${diff.color}`}
            >
              <span className="w-1.5 h-1.5 rounded-full currentColor" />
              {t("common.difficulty_" + (recipe.difficulty || "easy"))}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <FavBtn />
          <ActionBtn
            icon={Edit}
            onClick={() => onEdit(recipe)}
            variant="edit"
            title={t("common.edit")}
          />
          <ActionBtn
            icon={Trash2}
            onClick={() => onDelete(recipe)}
            variant="delete"
            title={t("common.delete")}
          />
        </div>
      </div>
    );
  }

  // Grid/Card view layout
  return (
    <article
      onClick={() => onView && onView(recipe)}
      className={`group rounded-3xl overflow-hidden ${colors.bgAlt} border ${colors.border} shadow-sm hover:shadow-xl transition-all duration-300 animate-zoom-in cursor-pointer`}
    >
      {/* Image Section */}
      <div className="aspect-video relative overflow-hidden">
        {recipe.images && recipe.images.length > 0 ? (
          <img
            src={recipe.images[0]}
            alt={recipe.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center text-5xl ${colors.textMuted} opacity-20`}
          >
            {meta.emoji}
          </div>
        )}

        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-md border shadow-xl text-xs font-bold ${meta.bg} ${meta.color} ${meta.border} ${colors.text}`}
          >
            {meta.emoji} {recipe.type_display}
          </span>
        </div>

        {/* Favorite Button (Top Right) */}
        <div className="absolute top-3 right-3">
          <FavBtn className="w-9 h-9 rounded-full shadow-lg" />
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ActionBtn
            icon={Edit}
            onClick={() => onEdit(recipe)}
            variant="overlay"
            title={t("common.edit")}
          />
          <ActionBtn
            icon={Trash2}
            onClick={() => onDelete(recipe)}
            variant="overlay"
            title={t("common.delete")}
          />
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        <h3
          className={`font-black text-xl leading-tight ${colors.text} group-hover:text-indigo-600 transition-colors tracking-tight`}
        >
          {recipe.name}
        </h3>

        {recipe.description && (
          <p
            className={`text-sm ${colors.textMuted} leading-relaxed italic line-clamp-2 opacity-80`}
          >
            "{recipe.description}"
          </p>
        )}

        {/* Meta Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-black px-3 py-2 rounded-xl ${colors.bg} ${colors.textMuted} ${colors.border} border uppercase tracking-widest`}
          >
            <Clock size={10} /> {t("common.prep")}: {recipe.prep_time}m
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-black px-3 py-2 rounded-xl ${colors.bg} ${colors.textMuted} ${colors.border} border uppercase tracking-widest`}
          >
            <Users size={10} /> {t("common.serv")}: {recipe.servings}
          </span>
        </div>
      </div>

      {/* Footer Section */}
      <div
        className={`px-6 py-4 border-t ${colors.border} ${colors.bgAlt2} flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor] ${diff.bg}`}
          />
          <span
            className={`text-xs font-black uppercase tracking-widest ${diff.color}`}
          >
            {t("common.difficulty_" + (recipe.difficulty || "easy"))}
          </span>
        </div>
        <span
          className={`text-xs font-bold ${colors.textMuted} uppercase tracking-widest opacity-60`}
        >
          {formattedDate}
        </span>
      </div>
    </article>
  );
}
