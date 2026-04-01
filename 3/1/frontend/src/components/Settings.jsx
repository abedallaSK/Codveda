import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Moon,
  Sun,
  Palette,
  Globe,
  Sparkles,
  ChevronRight,
  Check,
  Monitor,
  Languages,
  Save,
} from "lucide-react";

export default function Settings() {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const isDark = theme === "dark";
  const [activeSection, setActiveSection] = useState("appearance");
  const [showAccentPicker, setShowAccentPicker] = useState(false);

  // Accent color configuration
  const accentMap = {
    indigo: { bg: "bg-indigo-600", text: "text-indigo-600", hex: "#6366f1" },
    emerald: { bg: "bg-emerald-500", text: "text-emerald-500", hex: "#10b981" },
    rose: { bg: "bg-rose-500", text: "text-rose-500", hex: "#f43f5e" },
    amber: { bg: "bg-amber-500", text: "text-amber-500", hex: "#f59e0b" },
    sky: { bg: "bg-sky-500", text: "text-sky-500", hex: "#0ea5e9" },
  };
  const currentAccent = accentMap[accentColor] || accentMap.indigo;

  // Theme-based colors
  const colors = {
    bg: isDark ? "bg-gray-950" : "bg-gray-50",
    card: isDark ? "bg-gray-900/80" : "bg-white",
    cardHover: isDark ? "hover:bg-gray-800/80" : "hover:bg-gray-50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    textSecondary: isDark ? "text-gray-300" : "text-gray-700",
    border: isDark ? "border-gray-800" : "border-gray-200",
    borderFocus: isDark ? "focus:border-indigo-500" : "focus:border-indigo-600",
    inputBg: isDark ? "bg-gray-800/50" : "bg-gray-50",
    shadow: isDark ? "shadow-black/20" : "shadow-gray-200/50",
  };

  // Settings sections configuration
  const sections = [
    {
      id: "appearance",
      label: "Appearance",
      icon: Palette,
      desc: "Theme, colors & display",
    },
    {
      id: "language",
      label: "Language",
      icon: Languages,
      desc: "Locale & translations",
    },
  ];

  // Language options
  const languages = [
    { id: "en", name: "English", native: "English", flag: "🇺🇸", dir: "ltr" },
    { id: "ar", name: "Arabic", native: "العربية", flag: "🇸🇦", dir: "rtl" },
    { id: "he", name: "Hebrew", native: "עברית", flag: "🇮🇱", dir: "rtl" },
  ];

  // Accent colors for picker
  const accentOptions = Object.entries(accentMap).map(([id, data]) => ({
    id,
    ...data,
    name: id.charAt(0).toUpperCase() + id.slice(1),
  }));

  return (
    <div
      className={`min-h-screen ${colors.bg} ${colors.text} transition-colors duration-500`}
    >
      {/* Page Header */}
      <header
        className={`sticky top-0 z-40 ${colors.card} border-b ${colors.border} backdrop-blur-xl`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-xl ${currentAccent.bg}/10`}>
                <Sparkles size={20} className={currentAccent.text} />
              </div>
              <div>
                <h1 className="text-lg font-bold">{t("sidebar.settings")}</h1>
                <p className={`text-xs ${colors.textMuted}`}>
                  Manage your preferences
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg ${colors.inputBg} ${colors.border} border transition-all hover:scale-105`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${currentAccent.bg} ${currentAccent.bg.replace("600", "700").replace("500", "600")} text-white font-medium text-sm transition-all hover:shadow-lg active:scale-95`}
              >
                <Save size={14} />
                <span className="hidden sm:inline">Save</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Settings Navigation Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav
              className={`sticky top-24 ${colors.card} rounded-2xl border ${colors.border} p-2 ${colors.shadow} shadow-lg`}
            >
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      isActive
                        ? `${currentAccent.bg} text-white shadow-md`
                        : `${colors.textSecondary} ${colors.cardHover}`
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <Icon
                      size={18}
                      className={isActive ? "text-white" : colors.textMuted}
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`font-medium text-sm truncate ${isActive ? "text-white" : ""}`}
                      >
                        {section.label}
                      </div>
                      <div
                        className={`text-xs truncate ${isActive ? "text-white/70" : colors.textMuted}`}
                      >
                        {section.desc}
                      </div>
                    </div>
                    {isActive && (
                      <ChevronRight size={16} className="opacity-70" />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Settings Content Area */}
          <main className="flex-1 min-w-0 space-y-6">
            {/* Appearance Section */}
            {activeSection === "appearance" && (
              <div className="space-y-6 animate-fade-in">
                {/* Theme Selection Card */}
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Monitor size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Theme Mode</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Choose your preferred display mode
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        id: "light",
                        label: "Light",
                        icon: Sun,
                        desc: "Bright & clean",
                      },
                      {
                        id: "dark",
                        label: "Dark",
                        icon: Moon,
                        desc: "Easy on eyes",
                      },
                      {
                        id: "system",
                        label: "System",
                        icon: Monitor,
                        desc: "Follow OS",
                      },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      const isSelected =
                        (mode.id === "light" && !isDark) ||
                        (mode.id === "dark" && isDark) ||
                        mode.id === "system";
                      return (
                        <button
                          key={mode.id}
                          onClick={() => mode.id !== "system" && toggleTheme()}
                          className={`relative p-4 rounded-xl border-2 transition-all text-left ${
                            isSelected
                              ? `${currentAccent.border} ${currentAccent.bg}/10`
                              : `${colors.border} ${colors.inputBg} hover:${colors.borderFocus.replace("focus:", "")}`
                          }`}
                        >
                          {isSelected && (
                            <div
                              className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${currentAccent.bg} flex items-center justify-center`}
                            >
                              <Check size={12} className="text-white" />
                            </div>
                          )}
                          <Icon
                            size={24}
                            className={`mb-2 ${isSelected ? currentAccent.text : colors.textMuted}`}
                          />
                          <div
                            className={`font-medium text-sm ${isSelected ? colors.text : colors.textSecondary}`}
                          >
                            {mode.label}
                          </div>
                          <div className={`text-xs ${colors.textMuted}`}>
                            {mode.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Accent Color Card */}
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                        <Palette size={18} className={currentAccent.text} />
                      </div>
                      <div>
                        <h2 className="font-bold text-lg">Accent Color</h2>
                        <p className={`text-sm ${colors.textMuted}`}>
                          Personalize your interface
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowAccentPicker(!showAccentPicker)}
                      className={`text-sm font-medium ${currentAccent.text} hover:underline`}
                    >
                      {showAccentPicker ? "Done" : "Customize"}
                    </button>
                  </div>

                  {/* Color Preview */}
                  <div
                    className={`mb-6 p-4 rounded-xl ${colors.inputBg} border ${colors.border}`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${currentAccent.hex}, ${currentAccent.hex}dd)`,
                          boxShadow: `0 4px 14px ${currentAccent.hex}40`,
                        }}
                      />
                      <div>
                        <div className="font-medium">{currentAccent.name}</div>
                        <div
                          className={`text-xs ${colors.textMuted} font-mono`}
                        >
                          {currentAccent.hex}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Color Picker Grid */}
                  {showAccentPicker && (
                    <div className="grid grid-cols-5 gap-3 animate-slide-down">
                      {accentOptions.map((accent) => (
                        <button
                          key={accent.id}
                          onClick={() => setAccentColor(accent.id)}
                          className={`relative aspect-square rounded-xl transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                            isDark
                              ? "focus:ring-offset-gray-900"
                              : "focus:ring-offset-white"
                          } ${accentColor === accent.id ? "ring-2 ring-offset-2 ring-gray-400 scale-105" : ""}`}
                          style={{ backgroundColor: accent.hex }}
                          aria-label={`Select ${accent.name}`}
                          aria-pressed={accentColor === accent.id}
                        >
                          {accentColor === accent.id && (
                            <Check
                              size={16}
                              className="absolute inset-0 m-auto text-white drop-shadow"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* Language Section */}
            {activeSection === "language" && (
              <div className="space-y-6 animate-fade-in">
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Globe size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Language & Region</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Select your preferred language
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {languages.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => {
                          setLang(l.id);
                          document.documentElement.dir = l.dir;
                        }}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                          lang === l.id
                            ? `${currentAccent.border} ${currentAccent.bg}/10 border-2`
                            : `${colors.border} ${colors.inputBg} hover:${colors.cardHover}`
                        }`}
                        aria-pressed={lang === l.id}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-3xl">{l.flag}</span>
                          <div className="text-left">
                            <div
                              className={`font-medium ${lang === l.id ? currentAccent.text : colors.textSecondary}`}
                            >
                              {l.native}
                            </div>
                            <div className={`text-xs ${colors.textMuted}`}>
                              {l.name} • {l.dir.toUpperCase()}
                            </div>
                          </div>
                        </div>
                        {lang === l.id && (
                          <div
                            className={`w-6 h-6 rounded-full ${currentAccent.bg} flex items-center justify-center`}
                          >
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </section>

                {/* RTL Preview Notice */}
                {(lang === "ar" || lang === "he") && (
                  <div
                    className={`p-4 rounded-xl ${currentAccent.bg}/10 border ${currentAccent.border}/30 flex items-start gap-3`}
                  >
                    <Sparkles size={18} className={currentAccent.text} />
                    <div>
                      <div
                        className={`font-medium text-sm ${colors.textSecondary}`}
                      >
                        RTL Mode Active
                      </div>
                      <div className={`text-xs ${colors.textMuted}`}>
                        Interface direction has been updated for{" "}
                        {languages.find((l) => l.id === lang)?.native}.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
