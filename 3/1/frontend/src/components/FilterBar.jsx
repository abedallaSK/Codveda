import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Search, Filter, ChevronDown } from "lucide-react";

const TYPES = [
  { value: "all", label: "All Types", emoji: "🍴" },
  { value: "salad", label: "Salad", emoji: "🥗" },
  { value: "dessert", label: "Dessert", emoji: "🍰" },
  { value: "main", label: "Main Course", emoji: "🍛" },
  { value: "soup", label: "Soup", emoji: "🍲" },
  { value: "appetizer", label: "Appetizer", emoji: "🥙" },
  { value: "drink", label: "Drink", emoji: "🥤" },
  { value: "breakfast", label: "Breakfast", emoji: "🥞" },
  { value: "other", label: "Other", emoji: "🍽️" },
];

const DIFFICULTIES = [
  { value: "all", label: "All Levels" },
  { value: "easy", label: "😊 Easy" },
  { value: "medium", label: "😤 Medium" },
  { value: "hard", label: "🔥 Hard" },
];

export default function FilterBar({ filters, onChange, totalResults }) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    surface: isDark ? "bg-gray-800" : "bg-gray-50",
    surfaceHover: isDark ? "hover:bg-gray-700" : "hover:bg-gray-100",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderFocus: isDark ? "focus:border-indigo-500" : "focus:border-indigo-600",
    inputBg: isDark ? "bg-gray-800" : "bg-white",
    placeholder: isDark ? "placeholder-gray-500" : "placeholder-gray-400",
    accent: "text-indigo-600",
    accentBg: "bg-indigo-600",
    accentHover: "hover:bg-indigo-700",
  };

  const handleType = (type) => onChange({ ...filters, type });
  const handleSearch = (e) => onChange({ ...filters, search: e.target.value });
  const handleDifficulty = (e) =>
    onChange({ ...filters, difficulty: e.target.value });

  return (
    <div
      className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4 ${colors.bg}`}
    >
      {/* Search & Difficulty Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textMuted}`}
          />
          <input
            id="search-input"
            type="text"
            placeholder={
              t("dashboard.searchPlaceholder") ||
              "Search recipes by name, ingredient..."
            }
            value={filters.search}
            onChange={handleSearch}
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.placeholder} ${colors.borderFocus} focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all text-sm`}
          />
        </div>

        {/* Difficulty Select */}
        <div className="relative sm:w-44">
          <select
            id="difficulty-filter"
            value={filters.difficulty}
            onChange={handleDifficulty}
            className={`w-full appearance-none pl-4 pr-10 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} ${colors.borderFocus} focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all text-sm cursor-pointer`}
          >
            {DIFFICULTIES.map((d) => (
              <option
                key={d.value}
                value={d.value}
                className={isDark ? "bg-gray-800" : "bg-white"}
              >
                {d.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textMuted} pointer-events-none`}
          />
        </div>
      </div>

      {/* Type Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => {
          const isActive = filters.type === t.value;
          return (
            <button
              key={t.value}
              onClick={() => handleType(t.value)}
              className={`
                flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium
                border transition-all duration-200 cursor-pointer select-none
                ${
                  isActive
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700"
                    : `${colors.surface} ${colors.border} ${colors.textMuted} ${colors.surfaceHover} hover:border-indigo-300 dark:hover:border-indigo-700`
                }
              `}
              aria-pressed={isActive}
            >
              <span className="text-base">{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      {totalResults !== undefined && (
        <div className="flex items-center gap-2 pt-2">
          <Filter className={`w-4 h-4 ${colors.textMuted}`} />
          <p className={`text-sm ${colors.textMuted}`}>
            Showing{" "}
            <span className={`font-semibold ${colors.accent}`}>
              {totalResults}
            </span>{" "}
            recipe{totalResults !== 1 ? "s" : ""}
          </p>
        </div>
      )}
    </div>
  );
}
