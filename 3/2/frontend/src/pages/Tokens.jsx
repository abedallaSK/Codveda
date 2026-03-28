import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { useTokenRefresh } from "../hooks/useTokenRefresh";
import TokenDisplay from "../components/TokenDisplay";
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  Key,
  RefreshCw,
  Info,
  AlertTriangle,
} from "lucide-react";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Tokens = () => {
  const { accessToken, refreshToken } = useAuth();
  const { lang } = useSettings();
  const navigate = useNavigate();
  const { getTokenInfo, handleRefresh, refreshing, isTokenExpiringSoon } =
    useTokenRefresh();

  const t = { en, ar, he }[lang] || en;
  const tokenInfo = getTokenInfo();

  return (
    <div
      className={`w-full max-w-5xl p-4 md:p-8 bg-white dark:bg-zinc-900 rounded-[32px] shadow-lg dark:shadow-2xl max-h-[92vh] overflow-y-auto custom-scrollbar ${
        lang === "ar" ? "rtl" : "ltr"
      }`}
    >
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200 dark:border-white/10"
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-xl bg-gray-100 dark:bg-zinc-800/50 hover:bg-gray-200 dark:hover:bg-zinc-700/50 transition-colors text-gray-700 dark:text-gray-300"
          >
            <ArrowLeft
              size={20}
              className={lang === "ar" ? "-scale-x-100" : ""}
            />
          </button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
              {t.tokens}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Manage your authentication tokens
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-2 text-sm ${
            isTokenExpiringSoon()
              ? "bg-yellow-100 dark:bg-yellow-500/20 hover:bg-yellow-200 dark:hover:bg-yellow-500/30 text-yellow-700 dark:text-yellow-400"
              : "bg-primary/10 dark:bg-primary/20 hover:bg-primary/20 dark:hover:bg-primary/30 text-primary"
          } disabled:opacity-50`}
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          {t.refresh}
        </button>
      </motion.header>

      {/* Token Info Cards */}
      <div className="space-y-6">
        {/* Access Token */}
        <TokenDisplay
          title={t.accessToken}
          token={accessToken}
          onRefresh={handleRefresh}
          canRefresh={true}
        />

        {/* Refresh Token */}
        <TokenDisplay
          title={t.refreshToken}
          token={refreshToken}
          canRefresh={false}
        />

        {/* Token Details */}
        {tokenInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 dark:bg-zinc-900/40 border border-gray-200 dark:border-white/10 rounded-2xl p-5"
          >
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-4">
              <Info size={16} className="text-primary" />
              {t.tokenInfo}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-800/50 rounded-xl border border-gray-200 dark:border-white/10">
                <Key size={16} className="text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.tokenId}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-200 font-mono">
                    {tokenInfo.tokenId?.slice(0, 8)}...
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-800/50 rounded-xl border border-gray-200 dark:border-white/10">
                <Clock size={16} className="text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.expiresAt}
                  </p>
                  <p
                    className={`text-sm font-mono ${
                      isTokenExpiringSoon()
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    {tokenInfo.expiresAt?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-800/50 rounded-xl border border-gray-200 dark:border-white/10">
                <ShieldCheck
                  size={16}
                  className="text-gray-400 dark:text-gray-500"
                />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.issuer}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-200 font-mono">
                    {tokenInfo.issuer}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-800/50 rounded-xl border border-gray-200 dark:border-white/10">
                <Info size={16} className="text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.audience}
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-200 font-mono">
                    {tokenInfo.audience}
                  </p>
                </div>
              </div>
            </div>

            {isTokenExpiringSoon() && (
              <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-xl flex items-center gap-2">
                <AlertTriangle
                  size={16}
                  className="text-yellow-600 dark:text-yellow-400"
                />
                <p className="text-sm text-yellow-700 dark:text-yellow-400">
                  Token expiring soon. Consider refreshing.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Tokens;
