import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Moon,
  Sun,
  Palette,
  Globe,
  User,
  Bell,
  Shield,
  LogOut,
  Sparkles,
  ChevronRight,
  Check,
  Upload,
  Camera,
  Monitor,
  Smartphone,
  Tablet,
  Languages,
  Key,
  Trash2,
  Save,
  X,
} from "lucide-react";

export default function Settings() {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const isDark = theme === "dark";
  const [activeSection, setActiveSection] = useState("appearance");
  const [previewDevice, setPreviewDevice] = useState("desktop");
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
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      desc: "Alerts & preferences",
    },
    {
      id: "privacy",
      label: "Privacy",
      icon: Shield,
      desc: "Data & security settings",
    },
    {
      id: "account",
      label: "Account",
      icon: User,
      desc: "Profile & authentication",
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
                <span className="hidden sm:inline">Save Changes</span>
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

                {/* Device Preview Card */}
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Smartphone size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Preview</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        See how it looks on different devices
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4">
                    {[
                      { id: "mobile", icon: Smartphone, label: "Mobile" },
                      { id: "tablet", icon: Tablet, label: "Tablet" },
                      { id: "desktop", icon: Monitor, label: "Desktop" },
                    ].map((device) => {
                      const Icon = device.icon;
                      return (
                        <button
                          key={device.id}
                          onClick={() => setPreviewDevice(device.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                            previewDevice === device.id
                              ? `${currentAccent.bg} text-white`
                              : `${colors.inputBg} ${colors.textSecondary} hover:${colors.cardHover}`
                          }`}
                        >
                          <Icon size={14} />
                          <span className="hidden sm:inline">
                            {device.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Preview Frame */}
                  <div
                    className={`relative mx-auto rounded-2xl overflow-hidden border ${colors.border} ${colors.inputBg}`}
                    style={{
                      maxWidth:
                        previewDevice === "mobile"
                          ? "320px"
                          : previewDevice === "tablet"
                            ? "768px"
                            : "100%",
                      aspectRatio:
                        previewDevice === "mobile"
                          ? "9/19"
                          : previewDevice === "tablet"
                            ? "4/3"
                            : "16/9",
                    }}
                  >
                    <div className={`absolute inset-0 ${currentAccent.bg}/5`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-4xl mb-2`}>🍲</div>
                        <div className={`font-bold ${colors.textSecondary}`}>
                          Chef Master
                        </div>
                        <div className={`text-xs ${colors.textMuted}`}>
                          Preview Mode
                        </div>
                      </div>
                    </div>
                    {/* Device frame indicator */}
                    {previewDevice === "mobile" && (
                      <div className="absolute inset-0 border-4 border-gray-300 dark:border-gray-600 rounded-3xl pointer-events-none" />
                    )}
                  </div>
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

            {/* Notifications Section */}
            {activeSection === "notifications" && (
              <div className="space-y-6 animate-fade-in">
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Bell size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">
                        Notification Preferences
                      </h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Control how you receive updates
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        id: "recipes",
                        label: "New Recipes",
                        desc: "Get notified when new recipes are added",
                        enabled: true,
                      },
                      {
                        id: "favorites",
                        label: "Favorites Update",
                        desc: "Changes to your saved recipes",
                        enabled: true,
                      },
                      {
                        id: "tips",
                        label: "Chef Tips",
                        desc: "Weekly cooking tips and tricks",
                        enabled: false,
                      },
                      {
                        id: "promotions",
                        label: "Promotions",
                        desc: "Special offers and premium features",
                        enabled: false,
                      },
                    ].map((pref) => (
                      <div
                        key={pref.id}
                        className={`flex items-center justify-between p-4 rounded-xl ${colors.inputBg}`}
                      >
                        <div>
                          <div
                            className={`font-medium text-sm ${colors.textSecondary}`}
                          >
                            {pref.label}
                          </div>
                          <div className={`text-xs ${colors.textMuted}`}>
                            {pref.desc}
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.enabled}
                            className="sr-only peer"
                          />
                          <div
                            className={`w-11 h-6 rounded-full peer peer-focus:ring-2 ${currentAccent.ringSoft} ${
                              isDark
                                ? "bg-gray-700 peer-checked:bg-indigo-600"
                                : "bg-gray-300 peer-checked:bg-indigo-600"
                            } peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all`}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* Privacy Section */}
            {activeSection === "privacy" && (
              <div className="space-y-6 animate-fade-in">
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Shield size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Privacy & Security</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Manage your data and access
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        id: "analytics",
                        label: "Usage Analytics",
                        desc: "Help improve the app with anonymous data",
                        enabled: true,
                      },
                      {
                        id: "personalization",
                        label: "Personalized Content",
                        desc: "Tailor recommendations based on your activity",
                        enabled: true,
                      },
                      {
                        id: "sharing",
                        label: "Social Sharing",
                        desc: "Allow sharing recipes with friends",
                        enabled: false,
                      },
                    ].map((pref) => (
                      <div
                        key={pref.id}
                        className={`flex items-center justify-between p-4 rounded-xl ${colors.inputBg}`}
                      >
                        <div>
                          <div
                            className={`font-medium text-sm ${colors.textSecondary}`}
                          >
                            {pref.label}
                          </div>
                          <div className={`text-xs ${colors.textMuted}`}>
                            {pref.desc}
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.enabled}
                            className="sr-only peer"
                          />
                          <div
                            className={`w-11 h-6 rounded-full peer peer-focus:ring-2 ${currentAccent.ringSoft} ${
                              isDark
                                ? "bg-gray-700 peer-checked:bg-indigo-600"
                                : "bg-gray-300 peer-checked:bg-indigo-600"
                            } peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all`}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Danger Zone */}
                <section
                  className={`rounded-2xl border border-red-500/30 p-6 bg-red-500/5`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Trash2 size={18} className="text-red-500" />
                    <div>
                      <h3 className="font-bold text-lg text-red-500">
                        Danger Zone
                      </h3>
                      <p className="text-sm text-red-500/70">
                        Irreversible actions
                      </p>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all text-sm font-medium">
                    <Trash2 size={14} />
                    Delete Account
                  </button>
                </section>
              </div>
            )}

            {/* Account Section */}
            {activeSection === "account" && (
              <div className="space-y-6 animate-fade-in">
                {/* Profile Card */}
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <User size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Profile Information</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Manage your account details
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                    <div className="relative">
                      <div
                        className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${currentAccent.hex}, ${currentAccent.hex}cc)`,
                        }}
                      >
                        👨‍🍳
                      </div>
                      <button
                        className={`absolute -bottom-1 -right-1 p-2 rounded-full ${currentAccent.bg} text-white shadow-lg hover:scale-105 transition-transform`}
                      >
                        <Camera size={14} />
                      </button>
                    </div>
                    <div className="text-center sm:text-left">
                      <div className={`font-bold text-lg ${colors.text}`}>
                        Chef Master
                      </div>
                      <div className={`text-sm ${colors.textMuted}`}>
                        pro@chefmaster.app
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${currentAccent.bg}/10 ${currentAccent.text} mt-1`}
                      >
                        <Sparkles size={10} /> Pro Member
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className={`block text-xs font-medium ${colors.textMuted} mb-1`}
                      >
                        Display Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Chef Master"
                        className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} focus:outline-none focus:ring-2 ${currentAccent.ringSoft} ${colors.borderFocus}`}
                      />
                    </div>
                    <div>
                      <label
                        className={`block text-xs font-medium ${colors.textMuted} mb-1`}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="pro@chefmaster.app"
                        className={`w-full px-4 py-2.5 rounded-xl border ${colors.border} ${colors.inputBg} ${colors.text} focus:outline-none focus:ring-2 ${currentAccent.ringSoft} ${colors.borderFocus}`}
                      />
                    </div>
                  </div>
                </section>

                {/* Security Card */}
                <section
                  className={`${colors.card} rounded-2xl border ${colors.border} p-6 ${colors.shadow} shadow-lg`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${currentAccent.bg}/10`}>
                      <Key size={18} className={currentAccent.text} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Security</h2>
                      <p className={`text-sm ${colors.textMuted}`}>
                        Protect your account
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      className={`w-full flex items-center justify-between p-4 rounded-xl ${colors.inputBg} hover:${colors.cardHover} transition-all`}
                    >
                      <div className="text-left">
                        <div
                          className={`font-medium text-sm ${colors.textSecondary}`}
                        >
                          Change Password
                        </div>
                        <div className={`text-xs ${colors.textMuted}`}>
                          Update your login credentials
                        </div>
                      </div>
                      <ChevronRight size={18} className={colors.textMuted} />
                    </button>
                    <button
                      className={`w-full flex items-center justify-between p-4 rounded-xl ${colors.inputBg} hover:${colors.cardHover} transition-all`}
                    >
                      <div className="text-left">
                        <div
                          className={`font-medium text-sm ${colors.textSecondary}`}
                        >
                          Two-Factor Authentication
                        </div>
                        <div className={`text-xs ${colors.textMuted}`}>
                          Add an extra layer of security
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500`}
                      >
                        Setup
                      </span>
                    </button>
                  </div>
                </section>

                {/* Sign Out */}
                <button
                  className={`w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all font-medium`}
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Save Bar (Mobile) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-900/90 to-transparent pointer-events-none">
        <button
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl ${currentAccent.bg} text-white font-medium shadow-lg pointer-events-active active:scale-95 transition-transform`}
        >
          <Save size={18} />
          Save All Changes
        </button>
      </div>
    </div>
  );
}
