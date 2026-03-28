import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Moon, Sun, Plus, Globe } from "lucide-react";

export default function Header({ onAddNew, stats, currentView }) {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const isDark = theme === "dark";

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgAlt: isDark ? "bg-gray-800" : "bg-gray-50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    borderHover: isDark ? "hover:border-indigo-500" : "hover:border-indigo-600",
    accentBg: "bg-indigo-600",
    accentHover: "hover:bg-indigo-700",
    accentGlow: "shadow-indigo-500/30",
  };

  const viewTitle =
    currentView === "dashboard"
      ? t("dashboard.overview")
      : currentView === "settings"
        ? t("sidebar.settings")
        : currentView === "favorites"
          ? t("sidebar.favorites")
          : t("sidebar.recipes");

  const accents = [
    { id: "indigo", color: "#6366f1", class: "bg-indigo-600" },
    { id: "emerald", color: "#10b981", class: "bg-emerald-500" },
    { id: "rose", color: "#f43f5e", class: "bg-rose-500" },
    { id: "amber", color: "#f59e0b", class: "bg-amber-500" },
    { id: "sky", color: "#0ea5e9", class: "bg-sky-500" },
  ];

  // Language options with flags and labels
  const LANGUAGES = [
    { id: "en", label: "EN", name: "English", flag: "🇺🇸" },
    { id: "ar", label: "AR", name: "العربية", flag: "🇸🇦" },
    { id: "he", label: "HE", name: "עברית", flag: "🇮🇱" },
  ];

  return (
    <div
      className={`px-8 flex items-center justify-between border-b ${colors.border} ${colors.bg} sticky top-0 z-30 backdrop-blur-md`}
    >
      {/* Left Section - Title & Controls */}
      <div className="flex items-center gap-6">
        <h1
          className={`text-lg font-black ${colors.text} tracking-tight hidden sm:block`}
        >
          {viewTitle}
        </h1>

        <div
          className={`h-6 w-px ${isDark ? "bg-gray-700" : "bg-gray-200"} hidden sm:block`}
        />

        {/* Theme & Lang Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            className={`w-9 h-9 flex items-center justify-center rounded-xl ${colors.bgAlt} border ${colors.border} ${colors.borderHover} transition-all hover:shadow-md active:scale-95`}
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Moon size={16} className={colors.text} />
            ) : (
              <Sun size={16} className={colors.text} />
            )}
          </button>

          {/* Language Toggle - Now supports EN, AR, HE */}
          <div
            className={`flex items-center ${colors.bgAlt} p-1 rounded-xl border ${colors.border}`}
            role="radiogroup"
            aria-label="Select language"
          >
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all flex items-center gap-1 ${
                  lang === l.id
                    ? `${colors.accentBg} text-white shadow-lg ${colors.accentGlow}`
                    : `${colors.textMuted} hover:${colors.text}`
                }`}
                role="radio"
                aria-pressed={lang === l.id}
                aria-label={`Switch to ${l.name}`}
                title={l.name}
              >
                <span className="hidden xs:inline">{l.flag}</span>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Section - Accents, Stats, Add Button */}
      <div className="flex items-center gap-4">
        {/* Accent Colors */}
        <div
          className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-2xl ${colors.bgAlt} border ${colors.border}`}
        >
          {accents.map((a) => (
            <button
              key={a.id}
              onClick={() => setAccentColor(a.id)}
              className={`w-3.5 h-3.5 rounded-full transition-all hover:scale-125 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                accentColor === a.id
                  ? `ring-2 ring-offset-2 ${isDark ? "ring-offset-gray-900" : "ring-offset-white"} ring-indigo-600 scale-110`
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ backgroundColor: a.color }}
              aria-label={`Select ${a.id} accent color`}
            />
          ))}
        </div>

        {/* Stats (Desktop) */}
        <div
          className={`hidden lg:flex items-center gap-3 px-4 py-2 rounded-2xl ${colors.bgAlt} border ${colors.border} text-[10px] font-bold ${colors.textMuted} uppercase tracking-widest`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${colors.accentBg} animate-pulse`}
          />
          <span>
            {stats?.total || 0} {t("sidebar.recipes")}
          </span>
        </div>

        {/* Add New Button */}
        <button
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${colors.accentBg} ${colors.accentHover} text-white font-semibold text-sm shadow-lg ${colors.accentGlow} transition-all hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
          onClick={onAddNew}
          aria-label={t("sidebar.addNew")}
        >
          <Plus size={14} strokeWidth={3.5} />
          <span className="hidden sm:inline-block">{t("sidebar.addNew")}</span>
        </button>
      </div>
    </div>
  );
}
