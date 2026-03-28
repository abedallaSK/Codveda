import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "../context/SettingsContext";
import { useAuth } from "../context/AuthContext";
import {
  X,
  Palette,
  Type,
  Languages,
  Monitor,
  Bell,
  Volume2,
  Sparkles,
  Save,
  RotateCcw,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const themeColors = [
  { name: "purple", label: "Purple", color: "#8b5cf6" },
  { name: "blue", label: "Blue", color: "#3b82f6" },
  { name: "green", label: "Green", color: "#22c55e" },
  { name: "violet", label: "Violet", color: "#7c3aed" },
  { name: "orange", label: "Orange", color: "#f97316" },
  { name: "pink", label: "Pink", color: "#ec4899" },
  { name: "red", label: "Red", color: "#ef4444" },
  { name: "teal", label: "Teal", color: "#14b8a6" },
];

const themes = [
  { name: "dark", label: "Dark", icon: "🌙" },
  { name: "light", label: "Light", icon: "☀️" },
];

const fontSizes = [
  { name: "sm", label: "Small", value: "14px" },
  { name: "md", label: "Medium", value: "16px" },
  { name: "lg", label: "Large", value: "18px" },
  { name: "xl", label: "Extra Large", value: "20px" },
];

const languages = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "he", label: "עברית", flag: "🇮🇱" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
];

const SettingsPanel = ({ isOpen, onClose }) => {
  const { settings, updateSetting, saveToProfile, resetSettings, loading } =
    useSettings();

  const { isAuthenticated } = useAuth();

  const t = { en, ar, he }[settings.lang] || en;

  const handleSave = async () => {
    if (isAuthenticated) {
      await saveToProfile();
      toast.success(t.saved || "Settings saved!");
    } else {
      toast.success(t.savedLocally || "Settings saved locally!");
    }
    onClose();
  };

  const handleReset = () => {
    resetSettings();
    toast.success("Settings reset to defaults");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-zinc-900 border-l border-gray-200 dark:border-white/10 z-50 overflow-y-auto custom-scrollbar shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-b border-gray-200 dark:border-white/10 p-5 flex items-center justify-between z-10">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Settings
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Customize your experience
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl transition-colors"
              >
                <X size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-6">
              {/* Theme */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Monitor size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Theme
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {themes.map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => updateSetting("theme", theme.name)}
                      className={`p-4 rounded-xl border transition-all ${
                        settings.theme === theme.name
                          ? "bg-primary/10 border-primary text-gray-900 dark:text-gray-100 dark:bg-primary/20"
                          : "bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-white/20"
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{theme.icon}</span>
                      <span className="text-sm font-medium">{theme.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Theme Color */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Palette size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Accent Color
                  </h3>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {themeColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => updateSetting("themeColor", color.name)}
                      className={`relative p-3 rounded-xl border transition-all ${
                        settings.themeColor === color.name
                          ? "border-gray-800 dark:border-white/50 ring-2 ring-gray-300 dark:ring-white/20"
                          : "border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20"
                      }`}
                      style={{ background: color.color }}
                    >
                      {settings.themeColor === color.name && (
                        <CheckCircle
                          size={16}
                          className="absolute top-2 right-2 text-white drop-shadow dark:drop-shadow-lg"
                        />
                      )}
                      <span className="sr-only">{color.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Font Size */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Type size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Font Size
                  </h3>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {fontSizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => updateSetting("fontSize", size.name)}
                      className={`py-3 rounded-xl border transition-all ${
                        settings.fontSize === size.name
                          ? "bg-primary/10 border-primary text-gray-900 dark:text-gray-100 dark:bg-primary/20"
                          : "bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-white/20"
                      }`}
                    >
                      <span className="text-xs font-medium">{size.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Language */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Languages size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Language
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => updateSetting("lang", lang.code)}
                      className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                        settings.lang === lang.code
                          ? "bg-primary/10 border-primary text-gray-900 dark:text-gray-100 dark:bg-primary/20"
                          : "bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-white/20"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xl">{lang.flag}</span>
                        <span className="font-medium">{lang.label}</span>
                      </span>
                      {settings.lang === lang.code && (
                        <CheckCircle size={18} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </section>

              {/* Preferences */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={18} className="text-primary" />
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Preferences
                  </h3>
                </div>
                <div className="space-y-3">
                  <ToggleSetting
                    icon={<Bell size={18} />}
                    label="Notifications"
                    value={settings.notifications}
                    onChange={(v) => updateSetting("notifications", v)}
                  />
                  <ToggleSetting
                    icon={<Volume2 size={18} />}
                    label="Sound Effects"
                    value={settings.sound}
                    onChange={(v) => updateSetting("sound", v)}
                  />
                  <ToggleSetting
                    icon={<Sparkles size={18} />}
                    label="Animations"
                    value={settings.animations}
                    onChange={(v) => updateSetting("animations", v)}
                  />
                </div>
              </section>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-300 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} />
                  Reset
                </button>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
                >
                  <Save size={18} />
                  {loading ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Toggle Component
const ToggleSetting = ({ icon, label, value, onChange }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl">
    <div className="flex items-center gap-3">
      <span className="text-gray-500 dark:text-gray-400">{icon}</span>
      <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
    </div>
    <button
      onClick={() => onChange(!value)}
      className={`relative w-12 h-6 rounded-full transition-colors ${
        value ? "bg-primary" : "bg-gray-300 dark:bg-zinc-600"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
          value ? "left-7" : "left-1"
        }`}
      />
    </button>
  </div>
);

export default SettingsPanel;
