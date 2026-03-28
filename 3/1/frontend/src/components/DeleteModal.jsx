import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { AlertTriangle, X } from "lucide-react";

export default function DeleteModal({ recipe, onConfirm, onClose, loading }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Theme-based color classes
  const colors = {
    bg: isDark ? "bg-gray-900" : "bg-white",
    bgOverlay: isDark ? "bg-gray-900/80" : "bg-gray-900/50",
    text: isDark ? "text-gray-100" : "text-gray-900",
    textMuted: isDark ? "text-gray-400" : "text-gray-500",
    border: isDark ? "border-gray-700" : "border-gray-200",
    surface: isDark ? "bg-gray-800" : "bg-white",
    surfaceHover: isDark ? "hover:bg-gray-700" : "hover:bg-gray-50",
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${colors.bgOverlay} backdrop-blur-sm animate-fade-in`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`w-full max-w-sm ${colors.surface} border ${colors.border} shadow-2xl rounded-3xl overflow-hidden animate-zoom-in transform transition-all duration-300`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full ${colors.surfaceHover} ${colors.textMuted} hover:${colors.text} transition-colors`}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="p-8 text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6 animate-bounce">
            <AlertTriangle size={28} className="text-red-500" />
          </div>

          <h2
            id="delete-modal-title"
            className={`text-xl font-black ${colors.text} mb-2`}
          >
            Delete Recipe?
          </h2>

          <p
            className={`text-sm ${colors.textMuted} leading-relaxed mb-8 px-2`}
          >
            Are you sure you want to remove{" "}
            <span className={`${colors.text} font-bold`}>"{recipe?.name}"</span>
            ? This action is permanent and cannot be undone.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              className={`flex-1 py-3 px-4 rounded-xl border ${colors.border} ${colors.text} font-semibold text-sm ${colors.surfaceHover} transition-all hover:shadow-sm active:scale-[0.98]`}
              onClick={onClose}
              disabled={loading}
            >
              {t("common.cancel")}
            </button>
            <button
              id="confirm-delete-btn"
              className="flex-1 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-lg shadow-red-500/20 transition-all hover:shadow-red-500/30 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-600"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Deleting...
                </span>
              ) : (
                t("common.delete")
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
