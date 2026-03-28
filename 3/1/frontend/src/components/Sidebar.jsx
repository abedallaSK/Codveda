import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Plus,
  LayoutDashboard,
  BookOpen,
  Heart,
  Settings,
  Tag,
} from "lucide-react";

export default function Sidebar({
  filters,
  onChange,
  stats,
  onAddNew,
  currentView,
  onViewChange,
}) {
  const { t, lang } = useLanguage();
  const { theme, accentColor } = useTheme();
  const isDark = theme === "dark";

  // Map accent IDs to Tailwind classes
  const accentMap = {
    indigo: {
      bg: "bg-indigo-600",
      bgHover: "hover:bg-indigo-700",
      text: "text-indigo-600",
      bgSoft: "bg-indigo-50 dark:bg-indigo-900/20",
      border: "border-indigo-600",
      ring: "ring-indigo-600/20",
      hex: "#6366f1",
    },
    emerald: {
      bg: "bg-emerald-500",
      bgHover: "hover:bg-emerald-600",
      text: "text-emerald-500",
      bgSoft: "bg-emerald-50 dark:bg-emerald-900/20",
      border: "border-emerald-500",
      ring: "ring-emerald-500/20",
      hex: "#10b981",
    },
    rose: {
      bg: "bg-rose-500",
      bgHover: "hover:bg-rose-600",
      text: "text-rose-500",
      bgSoft: "bg-rose-50 dark:bg-rose-900/20",
      border: "border-rose-500",
      ring: "ring-rose-500/20",
      hex: "#f43f5e",
    },
    amber: {
      bg: "bg-amber-500",
      bgHover: "hover:bg-amber-600",
      text: "text-amber-500",
      bgSoft: "bg-amber-50 dark:bg-amber-900/20",
      border: "border-amber-500",
      ring: "ring-amber-500/20",
      hex: "#f59e0b",
    },
    sky: {
      bg: "bg-sky-500",
      bgHover: "hover:bg-sky-600",
      text: "text-sky-500",
      bgSoft: "bg-sky-50 dark:bg-sky-900/20",
      border: "border-sky-500",
      ring: "ring-sky-500/20",
      hex: "#0ea5e9",
    },
  };

  const currentAccent = accentMap[accentColor] || accentMap.indigo;

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    bgAlt2: isDark ? "bg-gray-700/50" : "bg-white/50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderLight: isDark ? "border-gray-700/50" : "border-gray-200/50",
    hoverBg: isDark ? "hover:bg-gray-700" : "hover:bg-gray-50",
  };

  const counts = {};
  if (stats?.by_type) {
    stats.by_type.forEach(({ type, count }) => {
      counts[type] = count;
    });
  }

  const NAV_ITEMS = [
    { id: "dashboard", label: t("sidebar.dashboard"), icon: LayoutDashboard },
    { id: "recipes", label: t("sidebar.recipes"), icon: BookOpen },
    { id: "favorites", label: t("sidebar.favorites"), icon: Heart },
    { id: "settings", label: t("sidebar.settings"), icon: Settings },
  ];

  const TYPES = [
    { value: "all", label: t("sidebar.total"), emoji: "🍴" },
    { value: "main", label: t("dashboard.type_main"), emoji: "🍛" },
    { value: "salad", label: t("dashboard.type_salad"), emoji: "🥗" },
    { value: "soup", label: t("dashboard.type_soup"), emoji: "🍲" },
    { value: "appetizer", label: t("dashboard.type_appetizer"), emoji: "🥙" },
    { value: "dessert", label: t("dashboard.type_dessert"), emoji: "🍰" },
    { value: "breakfast", label: t("dashboard.type_breakfast"), emoji: "🥞" },
    { value: "drink", label: t("dashboard.type_drink"), emoji: "🥤" },
  ];

  return (
    <aside
      className={`w-72 h-full ${colors.bg} border-r ${colors.border} flex flex-col flex-shrink-0 font-sans transition-colors duration-300`}
    >
      {/* Logo Section */}
      <div className={`p-6 border-b ${colors.border}`}>
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md"
            style={{
              background: `linear-gradient(135deg, ${currentAccent.hex}, ${currentAccent.hex}cc)`,
              boxShadow: `0 4px 14px ${currentAccent.hex}40`,
            }}
          >
            🍲
          </div>
          <div>
            <div
              className={`font-extrabold text-base tracking-tight ${colors.text}`}
            >
              {lang === "ar" ? "وصفات الطعام" : "Chef Master"}
            </div>
            <div
              className={`text-[10px] uppercase tracking-widest ${colors.textMuted} font-bold`}
            >
              Premium Dashboard
            </div>
          </div>
        </div>

        <button
          className={`w-full flex items-center justify-center gap-2 ${currentAccent.bg} ${currentAccent.bgHover} text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-[0.98]`}
          onClick={onAddNew}
          id="sidebar-add-btn"
          aria-label={t("sidebar.addNew")}
        >
          <Plus size={16} strokeWidth={3} />
          <span>{t("sidebar.addNew")}</span>
        </button>
      </div>

      {/* Main Navigation */}
      <nav
        className="flex-1 overflow-y-auto py-4 px-3 space-y-1"
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className={`px-3 mb-2 text-xs font-semibold ${colors.textMuted} uppercase tracking-wider`}
        >
          {t("sidebar.navigation") || "Navigation"}
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? `${currentAccent.bgSoft} ${currentAccent.text} font-semibold`
                  : `${colors.textMuted} ${colors.hoverBg} hover:${colors.text}`
              }`}
              onClick={() => onViewChange(item.id)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                className={`text-xl w-6 h-6 ${isActive ? currentAccent.text : ""}`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Categories Section */}
      {currentView === "recipes" && (
        <div className={`px-3 py-4 border-t ${colors.border}`}>
          <div
            className={`px-3 mb-2 text-xs font-semibold ${colors.textMuted} uppercase tracking-wider flex items-center gap-2`}
          >
            <Tag size={12} />
            {t("sidebar.categories")}
          </div>
          <div className="space-y-1">
            {TYPES.map((typeItem) => {
              const cnt =
                typeItem.value === "all"
                  ? stats?.total
                  : counts[typeItem.value];
              const isActive = filters.type === typeItem.value;
              return (
                <button
                  key={typeItem.value}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? `${currentAccent.bgSoft} ${colors.text} font-semibold ${currentAccent.border} border-l-2 pl-2.5`
                      : `${colors.textMuted} ${colors.hoverBg} hover:${colors.text}`
                  }`}
                  onClick={() => onChange({ ...filters, type: typeItem.value })}
                  aria-pressed={isActive}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base w-5 text-center">
                      {typeItem.emoji}
                    </span>
                    <span>{typeItem.label}</span>
                  </div>
                  {cnt !== undefined && (
                    <span
                      className={`text-xs py-0.5 px-2 rounded-full transition-colors ${
                        isActive
                          ? `${colors.bg} ${colors.textMuted} shadow-sm`
                          : `${colors.bgAlt} ${colors.textMuted}`
                      }`}
                    >
                      {cnt}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stats Section */}
      <div className={`p-4 border-t ${colors.border} ${colors.bgAlt}`}>
        <div
          className={`text-xs font-semibold ${colors.textMuted} uppercase tracking-wider mb-3`}
        >
          {t("sidebar.stats")}
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-sm ${colors.textMuted} font-medium`}>
            {t("sidebar.total")}
          </span>
          <span
            className={`text-sm font-bold ${colors.text} ${colors.bg} px-2 py-1 rounded border ${colors.border}`}
            style={{ borderColor: isDark ? "#374151" : "#e5e7eb" }}
          >
            {stats?.total || 0}
          </span>
        </div>
      </div>
    </aside>
  );
}
