import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useAuth } from "./AuthContext";

const SettingsContext = createContext(null);

const defaultSettings = {
  theme: "dark",
  themeColor: "prism-accent",
  fontSize: "md",
  lang: "en",
  sidebarCollapsed: false,
  notifications: true,
  sound: true,
  animations: true,
};

export const SettingsProvider = ({ children }) => {
  const { user, updateProfile, isAuthenticated } = useAuth();

  const [settings, setSettings] = useState(() => {
    const stored = localStorage.getItem("settings");
    return stored ? JSON.parse(stored) : defaultSettings;
  });

  const [loading, setLoading] = useState(false);

  // Apply theme
  useEffect(() => {
    document.documentElement.className =
      settings.theme === "light" ? "theme-light" : "theme-dark";
    document.documentElement.setAttribute("data-theme", settings.theme);
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings.theme]);

  // Apply theme color
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme-color",
      settings.themeColor,
    );
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings.themeColor]);

  // Apply font size
  useEffect(() => {
    const fontSizes = {
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "20px",
    };
    document.documentElement.style.setProperty(
      "--font-size-base",
      fontSizes[settings.fontSize] || "16px",
    );
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings.fontSize]);

  // Apply language
  useEffect(() => {
    const direction =
      settings.lang === "ar" || settings.lang === "he" ? "rtl" : "ltr";
    document.documentElement.dir = direction;
    document.documentElement.lang = settings.lang;
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings.lang]);

  // Load settings from user profile when authenticated
  useEffect(() => {
    if (isAuthenticated && user?.preferredLang) {
      setSettings((prev) => ({
        ...prev,
        lang: user.preferredLang,
      }));
    }
  }, [isAuthenticated, user]);

  // Update single setting
  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Update multiple settings
  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  // Save settings to user profile
  const saveToProfile = useCallback(async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    try {
      await updateProfile({
        preferredLang: settings.lang,
      });
    } catch (error) {
      console.error("Failed to save settings to profile:", error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, settings.lang, updateProfile]);

  // Reset to defaults
  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    localStorage.removeItem("settings");
  }, []);

  const value = {
    settings,
    theme: settings.theme,
    themeColor: settings.themeColor,
    fontSize: settings.fontSize,
    lang: settings.lang,
    sidebarCollapsed: settings.sidebarCollapsed,
    notifications: settings.notifications,
    sound: settings.sound,
    animations: settings.animations,
    updateSetting,
    updateSettings,
    saveToProfile,
    resetSettings,
    loading,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
};
