import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import {
  BookOpen,
  Tag,
  Clock,
  Heart,
  ArrowRight,
  TrendingUp,
  ChefHat,
  AlertCircle,
} from "lucide-react";

export default function Dashboard({
  stats,
  recipes,
  favorites = [],
  onViewAll,
  onView,
}) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Color helpers based on theme
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    bgAlt2: isDark ? "bg-gray-700/50" : "bg-white/50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderLight: isDark ? "border-gray-700/50" : "border-gray-200/50",
    accent: "text-indigo-600",
    accentBg: "bg-indigo-600",
    accentHover: "hover:text-indigo-600",
    rose: "text-rose-500",
    emerald: "text-emerald-500",
    amber: "text-amber-500",
    sky: "text-sky-500",
  };

  // Helper functions
  const getTotalRecipes = () => stats?.total || recipes.length || 0;
  const getCategoriesCount = () => stats?.by_type?.length || 0;
  const getAvgCookTime = () => {
    if (recipes.length === 0) return 0;
    const total = recipes.reduce(
      (acc, r) => acc + (r.total_time || r.cook_time + r.prep_time || 0),
      0,
    );
    return Math.round(total / recipes.length);
  };
  const getFavoritesCount = () => favorites.length;

  // Recent recipes: sorted by created_at descending
  const recentRecipes = [...recipes]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  const totalRecipes = getTotalRecipes();
  const distribution = stats?.by_type || [];

  // Empty state if no recipes
  if (recipes.length === 0 && !stats) {
    return (
      <div
        className={`flex flex-col items-center justify-center min-h-[60vh] text-center p-8 ${colors.bg}`}
      >
        <AlertCircle size={48} className={`${colors.textMuted} mb-4`} />
        <h3 className={`text-2xl font-black ${colors.text} mb-2`}>
          No recipes yet
        </h3>
        <p className={`${colors.textMuted} max-w-md`}>
          Click the <strong>+ Add Recipe</strong> button to create your first
          delicious dish!
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-10 ${colors.bg} ${colors.text}`}>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label={t("sidebar.total")}
          value={totalRecipes}
          icon={BookOpen}
          colorClass={colors.accent}
          trend={totalRecipes > 5 ? "+2 this week" : null}
          loading={!stats && recipes.length === 0}
          isDark={isDark}
          colors={colors}
        />
        <StatCard
          label={t("sidebar.categories")}
          value={getCategoriesCount()}
          icon={Tag}
          colorClass={colors.sky}
          loading={!stats && recipes.length === 0}
          isDark={isDark}
          colors={colors}
        />
        <StatCard
          label={t("dashboard.avgTime")}
          value={`${getAvgCookTime()}m`}
          icon={Clock}
          colorClass={colors.amber}
          loading={!stats && recipes.length === 0}
          isDark={isDark}
          colors={colors}
        />
        <StatCard
          label={t("sidebar.favorites")}
          value={getFavoritesCount()}
          icon={Heart}
          colorClass={colors.rose}
          loading={!stats && recipes.length === 0}
          isDark={isDark}
          colors={colors}
        />
      </div>

      {/* Main Grid: Recent + Distribution */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Recipes */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-black ${colors.text} tracking-tight`}>
              {t("dashboard.recent")}
            </h2>
            {onViewAll && (
              <button
                onClick={onViewAll}
                className={`text-xs font-bold ${colors.accent} hover:underline uppercase tracking-widest flex items-center gap-1`}
              >
                {t("dashboard.viewAll")}
                <ArrowRight size={12} />
              </button>
            )}
          </div>

          <div
            className={`${colors.bgAlt} rounded-2xl border ${colors.border} overflow-hidden shadow-sm`}
          >
            {recentRecipes.length > 0 ? (
              <div
                className={`divide-y ${isDark ? "divide-gray-700" : "divide-gray-200"}`}
              >
                {recentRecipes.map((recipe, idx) => (
                  <motion.div
                    key={recipe.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => onView && onView(recipe)}
                    className={`flex items-center gap-4 p-5 ${colors.bgAlt2} hover:${colors.bgAlt} transition-all group cursor-pointer`}
                  >
                    {/* Thumbnail */}
                    <div
                      className={`w-14 h-14 rounded-xl ${colors.bg} overflow-hidden flex-shrink-0 border ${colors.border} shadow-sm`}
                    >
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
                          🍲
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-bold ${colors.text} truncate group-hover:${colors.accent} transition-colors`}
                      >
                        {recipe.name}
                      </h3>
                      <div
                        className={`flex items-center gap-2 mt-1 text-xs ${colors.textMuted}`}
                      >
                        <span className="uppercase tracking-wider">
                          {recipe.type_display}
                        </span>
                        <span>•</span>
                        <span>
                          {recipe.total_time ||
                            recipe.cook_time + recipe.prep_time ||
                            0}{" "}
                          min
                        </span>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="hidden md:block text-right">
                      <div
                        className={`text-[11px] font-medium ${colors.textMuted}`}
                      >
                        {new Date(recipe.created_at).toLocaleDateString(
                          undefined,
                          {
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </div>
                    </div>

                    {/* Arrow icon */}
                    <ArrowRight
                      size={18}
                      className={`${colors.textMuted} group-hover:${colors.accent} transition-colors`}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className={`p-12 text-center ${colors.textMuted} italic`}>
                {t("dashboard.empty")}
              </div>
            )}
          </div>
        </div>

        {/* Distribution + Tip */}
        <div className="space-y-6">
          <h2 className={`text-2xl font-black ${colors.text} tracking-tight`}>
            {t("dashboard.distribution")}
          </h2>

          <div
            className={`${colors.bgAlt} rounded-2xl border ${colors.border} p-6 shadow-sm`}
          >
            {distribution.length > 0 ? (
              <div className="space-y-5">
                {distribution.map((item, idx) => {
                  const percent = Math.round((item.count / totalRecipes) * 100);
                  const accentColors = [
                    "bg-indigo-500",
                    "bg-sky-500",
                    "bg-emerald-500",
                    "bg-amber-500",
                    "bg-rose-500",
                  ];
                  return (
                    <div key={item.type} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span
                          className={`font-medium ${colors.text} capitalize`}
                        >
                          {item.type}
                        </span>
                        <span className={colors.textMuted}>
                          {item.count} ({percent}%)
                        </span>
                      </div>
                      <div
                        className={`h-2 w-full ${colors.bg} rounded-full overflow-hidden`}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className={`h-full rounded-full ${accentColors[idx % accentColors.length]}`}
                          style={{ opacity: 1 - idx * 0.15 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                className={`py-8 text-center ${colors.textMuted} text-sm italic`}
              >
                No categories yet
              </div>
            )}

            {/* Health indicator */}
            <div className={`mt-6 pt-6 border-t ${colors.border}`}>
              <div
                className={`flex items-center justify-between text-xs font-bold ${colors.textMuted} uppercase tracking-wider`}
              >
                <span>{t("dashboard.health")}</span>
                <span className="text-emerald-500 flex items-center gap-1">
                  <TrendingUp size={12} />
                  {t("dashboard.optimal")}
                </span>
              </div>
            </div>
          </div>

          {/* Chef Tip */}
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 p-6 rounded-2xl text-white shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <ChefHat size={24} />
              <span className="text-xs font-black uppercase tracking-widest opacity-80">
                Chef Pro Tip
              </span>
            </div>
            <p className="text-sm font-medium leading-relaxed">
              {distribution.length > 0 && distribution[0]?.type !== "main"
                ? "Try adding more 'Main Course' recipes to balance your distribution!"
                : "Experiment with new cuisines to expand your culinary repertoire!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------
// Stat Card Component
// ------------------------------------------------------------
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  trend,
  loading,
  isDark,
  colors,
}) {
  if (loading) {
    return (
      <div
        className={`p-6 rounded-2xl ${colors.bgAlt} border ${colors.border} shadow-sm animate-pulse`}
      >
        <div className={`w-10 h-10 rounded-xl ${colors.bg} mb-4`} />
        <div className={`h-8 w-20 ${colors.bg} rounded mb-2`} />
        <div className={`h-4 w-24 ${colors.bg} rounded`} />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`p-6 rounded-2xl ${colors.bgAlt} border ${colors.border} shadow-sm hover:shadow-md transition-all relative overflow-hidden group`}
    >
      <div
        className={`absolute -right-6 -top-6 text-8xl ${colors.textMuted} opacity-5 group-hover:opacity-10 transition-all duration-700 group-hover:scale-110`}
      >
        {Icon && <Icon size={56} />}
      </div>
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.bg} border ${colors.border} shadow-inner ${colorClass}`}
        >
          {Icon && <Icon size={20} />}
        </div>
        {trend && (
          <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
            {trend}
          </span>
        )}
      </div>
      <div>
        <div
          className={`text-3xl font-black ${colors.text} tracking-tighter mb-1`}
        >
          {value}
        </div>
        <div
          className={`text-[11px] font-black ${colors.textMuted} uppercase tracking-widest`}
        >
          {label}
        </div>
      </div>
    </motion.div>
  );
}
