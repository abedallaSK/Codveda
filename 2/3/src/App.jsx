import React, { useState, useEffect } from "react";
import Calculator from "./components/Calculator";

const colors = [
  { name: "Purple", value: "#aa3bff" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#10b981" },
  { name: "Orange", value: "#f97316" },
];

export default function App() {
  const getSaved = () => {
    try {
      const s = localStorage.getItem("calc-settings");
      return s ? JSON.parse(s) : null;
    } catch (e) {
      return null;
    }
  };

  const [isDark, setIsDark] = useState(
    () =>
      getSaved()?.isDark ??
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [primaryColor, setPrimaryColor] = useState(
    () => getSaved()?.primaryColor ?? "#aa3bff",
  );
  const [fontSize, setFontSize] = useState(
    () => getSaved()?.fontSize ?? "medium",
  );
  const [saveLocally, setSaveLocally] = useState(
    () => getSaved()?.saveLocally ?? true,
  );

  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "calc-settings",
      JSON.stringify({ isDark, primaryColor, fontSize, saveLocally }),
    );

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    document.documentElement.style.setProperty(
      "--color-primary-light",
      primaryColor,
    );
    document.documentElement.style.setProperty(
      "--color-primary-dark",
      primaryColor,
    );
  }, [isDark, primaryColor, fontSize, saveLocally]);

  const fontClassMap = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 sm:p-8 ${fontClassMap[fontSize] || "text-base"}`}
    >
      <div className="max-w-md w-full relative">
        {/* Header Area */}
        <div className="flex items-center justify-between mb-[1em]">
          <div className="flex flex-col">
            <h1 className="text-[1.8em] font-black tracking-tighter bg-gradient-to-r from-[var(--color-primary-light)] to-blue-500 bg-clip-text text-transparent">
              Abedallask Calculator
            </h1>
            <p className="text-[#a1a1aa] text-[0.75em] font-bold tracking-[0.2em] uppercase mt-1">
              Professional Suite
            </p>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="p-[0.5em] rounded-2xl bg-white dark:bg-[#1c1c1e] text-[#1c1c1e] dark:text-[#f2f2f7] shadow-lg border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10 transition-all active:scale-95 text-[1.25em]"
            title="Settings"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1.25em"
              height="1.25em"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
          </button>
        </div>

        {/* Main Calculator */}
        <Calculator saveLocally={saveLocally} />
      </div>

      {/* Settings Modal Layer */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#f2f2f7] dark:bg-[#1c1c1e] w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border border-black/10 dark:border-white/10 relative overflow-hidden slide-in-from-bottom-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-[1.5em] font-black text-[#1c1c1e] dark:text-[#f2f2f7]">
                Settings
              </h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-black dark:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Theme Toggle */}
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#1c1c1e] dark:text-[#f2f2f7]">
                  Appearance
                </span>
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-[#f2f2f7] font-medium shadow-sm border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  {isDark ? (
                    <>
                      <span className="text-xl">🌙</span> Dark
                    </>
                  ) : (
                    <>
                      <span className="text-xl">☀️</span> Light
                    </>
                  )}
                </button>
              </div>

              {/* Color Themes */}
              <div>
                <span className="font-bold text-[#1c1c1e] dark:text-[#f2f2f7] block mb-3">
                  Accent Color
                </span>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setPrimaryColor(color.value)}
                      className={`w-10 h-10 rounded-full border-4 transition-transform hover:scale-110 shadow-sm ${primaryColor === color.value ? "border-zinc-800 dark:border-zinc-200" : "border-transparent"}`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#1c1c1e] dark:text-[#f2f2f7]">
                  Scaling Size
                </span>
                <div className="flex gap-1 bg-black/5 dark:bg-white/5 rounded-xl p-1">
                  {["small", "medium", "large"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all capitalize ${size === "large" ? "text-lg" : size === "small" ? "text-xs" : "text-sm"} ${fontSize === size ? "bg-white dark:bg-[#2c2c2e] text-[#1c1c1e] dark:text-white shadow-sm" : "text-[#a1a1aa] hover:text-[#52525b] dark:hover:text-[#e4e4e7]"}`}
                    >
                      {size[0]}
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-black/5 dark:border-white/5" />

              {/* Persistence Toggle */}
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="font-bold text-[#1c1c1e] dark:text-[#f2f2f7]">
                    Save History Data
                  </span>
                  <span className="text-xs text-[#a1a1aa] font-medium mt-0.5">
                    Persist history locally
                  </span>
                </div>

                <button
                  onClick={() => setSaveLocally(!saveLocally)}
                  className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${saveLocally ? "bg-[var(--color-primary-light)]" : "bg-black/10 dark:bg-white/10"}`}
                >
                  <div
                    className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 shadow-sm ${saveLocally ? "translate-x-6" : "translate-x-0"}`}
                  ></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
