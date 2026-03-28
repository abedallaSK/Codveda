import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { useActivities } from "../hooks/useActivities";
import { useNavigate } from "react-router-dom";
import SettingsPanel from "../components/SettingsPanel";
import {
  LogOut,
  Settings,
  ShieldCheck,
  Star,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  SortAsc,
  Send,
  Terminal,
  AlertTriangle,
  Info,
  CheckCircle2,
  RefreshCw,
  Loader2,
  User,
} from "lucide-react";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Dashboard = () => {
  const { user, logout, accessToken } = useAuth();
  const { fontSize, lang, themeColor } = useSettings();
  const navigate = useNavigate();

  const t = { en, ar, he }[lang] || en;

  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [filters, setFilters] = useState({
    type: "all",
    sortBy: "createdAt",
    search: "",
  });
  const [expandedLog, setExpandedLog] = useState(null);
  const [commentTexts, setCommentTexts] = useState({});

  const {
    activities,
    pagination,
    isLoading,
    error,
    refetch,
    isFetching,
    starActivity,
    addComment,
  } = useActivities(filters);

  const handleToggleStar = useCallback(
    (id) => {
      starActivity.mutate(id);
    },
    [starActivity],
  );

  const handleAddComment = useCallback(
    (id, text) => {
      if (!text.trim()) return;
      addComment.mutate(
        { id, text },
        {
          onSuccess: () => {
            setCommentTexts((prev) => ({ ...prev, [id]: "" }));
          },
        },
      );
    },
    [addComment],
  );

  const getAvatarColor = (name) => {
    const colors = [
      "bg-primary",
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
    ];
    const index = name?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "var(--bg-secondary)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-color)",
          },
          success: { iconTheme: { primary: "#22c55e", secondary: "#fff" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={showSettingsPanel}
        onClose={() => setShowSettingsPanel(false)}
      />

      <div
        className={`w-full max-w-5xl p-4 md:p-8 bg-white dark:bg-zinc-900 rounded-[32px] shadow-lg dark:shadow-2xl max-h-[92vh] overflow-y-auto custom-scrollbar ${
          lang === "ar" ? "rtl" : "ltr"
        }`}
      >
        {/* Header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-6 border-b border-gray-200 dark:border-white/10"
        >
          <div>
            <motion.h1
              className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent"
              whileHover={{ scale: 1.02 }}
            >
              {t.dashboard}
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400 mt-3 flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm">
                {t.activeSession} •{" "}
                <span className="font-semibold text-gray-900 dark:text-gray-200">
                  {user?.name || "Authorized Node"}
                </span>
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/profile")}
              className="p-3 rounded-2xl transition-all border border-gray-300 dark:border-white/10 flex items-center gap-2 bg-white dark:bg-zinc-800/50 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 hover:border-primary"
              title={t.profile}
            >
              <User size={18} />
              <span className="hidden sm:inline text-sm">{t.profile}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/tokens")}
              className="p-3 rounded-2xl transition-all border border-gray-300 dark:border-white/10 flex items-center gap-2 bg-white dark:bg-zinc-800/50 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 hover:border-primary"
              title={t.tokens}
            >
              <ShieldCheck size={18} />
              <span className="hidden sm:inline text-sm">{t.tokens}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/devices")}
              className="p-3 rounded-2xl transition-all border border-gray-300 dark:border-white/10 flex items-center gap-2 bg-white dark:bg-zinc-800/50 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 hover:border-primary"
              title={t.devices}
            >
              <Terminal size={18} />
              <span className="hidden sm:inline text-sm">{t.devices}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSettingsPanel(true)}
              className="p-3 rounded-2xl transition-all border border-gray-300 dark:border-white/10 flex items-center gap-2 bg-white dark:bg-zinc-800/50 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 hover:border-primary"
              title={t.settings}
            >
              <Settings size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => logout()}
              className="px-5 py-2.5 rounded-2xl transition-all flex items-center gap-2 border border-gray-300 dark:border-white/10 bg-white dark:bg-zinc-800/50 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-500/30"
            >
              <LogOut
                size={16}
                className={lang === "ar" ? "-scale-x-100" : ""}
              />
              <span className="text-sm font-medium">{t.terminateSession}</span>
            </motion.button>
          </div>
        </motion.header>

        {/* User Info Card */}
        {!!user && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 p-5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-zinc-900/40 shadow-sm dark:shadow-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${getAvatarColor(user.name)} flex items-center justify-center text-white font-bold text-sm border border-white/10 dark:border-white/10 shadow-md dark:shadow-none`}
                >
                  {getInitials(user.name)}
                </div>
                <div>
                  <p className="text-gray-900 dark:text-gray-200 font-semibold">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="text-gray-600 dark:text-gray-400">
                  {t.accessTier}:{" "}
                  <span className="font-semibold text-primary">
                    {user.role || "user"}
                  </span>
                </div>
                <div className="font-mono text-xs bg-gray-100 dark:bg-zinc-800/50 px-3 py-1.5 rounded-full text-gray-700 dark:text-gray-400">
                  ID: {user._id?.slice(-6) || "N/A"}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      user.isActive ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {user.isActive ? t.active : t.inactive}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Activity Logs Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Controls */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-gray-200 dark:border-white/10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-200 flex items-center gap-3">
              <Terminal size={22} className="text-primary" />
              {t.activityLogs}
              {!isLoading && (
                <span className="text-xs font-normal bg-gray-100 dark:bg-zinc-800/50 px-2.5 py-1 rounded-full text-gray-600 dark:text-gray-400">
                  {activities.length} {t.entries}
                </span>
              )}
            </h2>

            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              {/* Search */}
              <div className="relative flex-1 lg:flex-none">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:right-3 rtl:left-auto"
                />
                <input
                  type="text"
                  placeholder={t.searchLogs}
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                  }
                  className="w-full lg:w-48 bg-white dark:bg-zinc-800/50 rounded-xl pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2.5 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 border border-gray-300 dark:border-white/10 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all shadow-sm dark:shadow-none"
                />
              </div>

              {/* Filter */}
              <div className="flex items-center bg-white dark:bg-zinc-800/50 rounded-xl px-3 border border-gray-300 dark:border-white/10 shadow-sm dark:shadow-none">
                <Filter
                  size={14}
                  className="text-gray-400 dark:text-gray-500 me-2"
                />
                <select
                  value={filters.type}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, type: e.target.value }))
                  }
                  className="bg-transparent text-gray-900 dark:text-gray-200 text-sm py-2.5 focus:outline-none appearance-none cursor-pointer min-w-[100px]"
                >
                  <option value="all" className="bg-white dark:bg-zinc-800">
                    {t.allTypes}
                  </option>
                  <option value="info" className="bg-white dark:bg-zinc-800">
                    {t.info}
                  </option>
                  <option value="warning" className="bg-white dark:bg-zinc-800">
                    {t.warning}
                  </option>
                  <option value="success" className="bg-white dark:bg-zinc-800">
                    {t.success}
                  </option>
                </select>
              </div>

              {/* Sort */}
              <div className="flex items-center bg-white dark:bg-zinc-800/50 rounded-xl px-3 border border-gray-300 dark:border-white/10 shadow-sm dark:shadow-none">
                <SortAsc
                  size={14}
                  className="text-gray-400 dark:text-gray-500 me-2"
                />
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, sortBy: e.target.value }))
                  }
                  className="bg-transparent text-gray-900 dark:text-gray-200 text-sm py-2.5 focus:outline-none appearance-none cursor-pointer min-w-[100px]"
                >
                  <option
                    value="createdAt"
                    className="bg-white dark:bg-zinc-800"
                  >
                    {t.newest}
                  </option>
                  <option value="stars" className="bg-white dark:bg-zinc-800">
                    {t.mostStarred}
                  </option>
                </select>
              </div>

              {/* Refresh Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => refetch()}
                disabled={isFetching}
                className={`p-2.5 rounded-xl border transition-all ${
                  isFetching
                    ? "bg-gray-100 dark:bg-zinc-800/30 border-gray-300 dark:border-white/10 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                    : "bg-white dark:bg-zinc-800/50 border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700/50 hover:border-primary"
                }`}
                title={t.refresh}
              >
                <RefreshCw
                  size={16}
                  className={isFetching ? "animate-spin" : ""}
                />
              </motion.button>
            </div>
          </div>

          {/* Logs List */}
          <div className="space-y-4">
            {isLoading ? (
              [...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="p-5 rounded-3xl bg-white dark:bg-zinc-900/40 border border-gray-200 dark:border-white/10 animate-pulse space-y-4 shadow-sm dark:shadow-none"
                >
                  <div className="flex gap-4">
                    <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-zinc-800" />
                    <div className="flex-1 space-y-3">
                      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 dark:bg-zinc-800 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))
            ) : error ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 text-center bg-red-50 dark:bg-red-500/5 border border-red-200 dark:border-red-500/20 rounded-3xl"
              >
                <AlertTriangle
                  size={32}
                  className="mx-auto mb-3 text-red-500 dark:text-red-400"
                />
                <p className="font-medium text-gray-900 dark:text-gray-200">
                  {t.failedToLoad}
                </p>
                <button
                  onClick={() => refetch()}
                  className="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors text-sm"
                >
                  {t.tryAgain}
                </button>
              </motion.div>
            ) : activities.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 text-center bg-gray-50 dark:bg-zinc-900/20 border border-dashed border-gray-300 dark:border-white/10 rounded-3xl"
              >
                <Search
                  size={40}
                  className="mx-auto mb-4 text-gray-400 dark:text-gray-500"
                />
                <p className="text-lg font-medium text-gray-900 dark:text-gray-200 mb-2">
                  {t.noLogsFound}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.tryAdjustFilters}
                </p>
              </motion.div>
            ) : (
              <AnimatePresence mode="popLayout">
                {activities.map((log, index) => (
                  <motion.div
                    layout
                    key={log.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ delay: index * 0.03 }}
                    className={`p-5 rounded-3xl border transition-all cursor-pointer group shadow-sm dark:shadow-none ${
                      log.type === "warning"
                        ? "bg-red-50 dark:bg-red-500/5 border-red-200 dark:border-red-500/20 hover:border-red-300 dark:hover:border-red-500/40"
                        : log.type === "success"
                          ? "bg-green-50 dark:bg-green-500/5 border-green-200 dark:border-green-500/20 hover:border-green-300 dark:hover:border-green-500/40"
                          : "bg-white dark:bg-zinc-900/40 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-zinc-900/60"
                    }`}
                    onClick={() =>
                      setExpandedLog(expandedLog === log.id ? null : log.id)
                    }
                  >
                    <div className="flex items-start gap-4">
                      <motion.div
                        className={`mt-1 p-2 rounded-xl ${
                          log.type === "warning"
                            ? "bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400"
                            : log.type === "success"
                              ? "bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400"
                              : "bg-primary/10 text-primary"
                        }`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        {log.type === "warning" ? (
                          <AlertTriangle size={18} />
                        ) : log.type === "success" ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <Info size={18} />
                        )}
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-4">
                          <p className="text-gray-900 dark:text-gray-200 font-medium leading-relaxed line-clamp-2 group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors">
                            {log.message}
                          </p>
                          <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 uppercase whitespace-nowrap bg-gray-100 dark:bg-zinc-800/50 px-2.5 py-1 rounded-full">
                            {new Date(log.createdAt).toLocaleTimeString(
                              lang === "ar" ? "ar-EG" : "en-US",
                              { hour: "2-digit", minute: "2-digit" },
                            )}
                          </span>
                        </div>

                        <div className="flex items-center gap-5 mt-4 pt-3 border-t border-gray-200 dark:border-white/10">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleStar(log.id);
                            }}
                            disabled={starActivity.isPending}
                            className={`flex items-center gap-1.5 text-xs font-bold transition-all ${
                              log.isStarred
                                ? "text-yellow-500 dark:text-yellow-400"
                                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                            }`}
                          >
                            {starActivity.isPending &&
                            starActivity.variables === log.id ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Star
                                size={14}
                                fill={log.isStarred ? "currentColor" : "none"}
                              />
                            )}
                            <span>{log.stars}</span>
                          </motion.button>

                          <button
                            onClick={(e) => e.stopPropagation()}
                            className={`flex items-center gap-1.5 text-xs font-bold transition-all ${
                              expandedLog === log.id
                                ? "text-primary"
                                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                            }`}
                          >
                            <MessageSquare size={14} />
                            <span>
                              {log.comments?.length || 0} {t.comments}
                            </span>
                            {expandedLog === log.id ? (
                              <ChevronUp size={14} />
                            ) : (
                              <ChevronDown size={14} />
                            )}
                          </button>
                        </div>

                        <AnimatePresence>
                          {expandedLog === log.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="mt-6 pt-5 border-t border-gray-200 dark:border-white/10 space-y-4">
                                {(log.comments || []).map((comment, i) => (
                                  <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex gap-3"
                                  >
                                    <div
                                      className={`w-8 h-8 rounded-full ${getAvatarColor(
                                        comment.author || user?.name,
                                      )} flex items-center justify-center text-white font-bold text-xs flex-shrink-0 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none`}
                                    >
                                      {getInitials(
                                        comment.author || user?.name,
                                      )}
                                    </div>
                                    <div className="flex-1 bg-gray-100 dark:bg-zinc-800/50 p-3.5 rounded-2xl rounded-tl-none text-gray-800 dark:text-gray-200 text-sm leading-relaxed border border-gray-200 dark:border-white/10">
                                      <p className="font-medium text-gray-900 dark:text-gray-200 mb-1">
                                        {comment.author || user?.name}
                                      </p>
                                      <p>{comment.text || comment}</p>
                                      {comment.timestamp && (
                                        <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-2 block">
                                          {new Date(
                                            comment.timestamp,
                                          ).toLocaleString(
                                            lang === "ar" ? "ar-EG" : "en-US",
                                          )}
                                        </span>
                                      )}
                                    </div>
                                  </motion.div>
                                ))}

                                <div className="flex gap-2.5 pt-2">
                                  <div
                                    className={`w-8 h-8 rounded-full ${getAvatarColor(
                                      user?.name,
                                    )} flex items-center justify-center text-white font-bold text-xs flex-shrink-0 border border-gray-200 dark:border-white/10 shadow-sm dark:shadow-none`}
                                  >
                                    {getInitials(user?.name)}
                                  </div>
                                  <div className="flex-1 flex gap-2">
                                    <input
                                      type="text"
                                      placeholder={t.writeComment}
                                      value={commentTexts[log.id] || ""}
                                      onChange={(e) =>
                                        setCommentTexts((prev) => ({
                                          ...prev,
                                          [log.id]: e.target.value,
                                        }))
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter" && !e.shiftKey) {
                                          e.preventDefault();
                                          handleAddComment(
                                            log.id,
                                            commentTexts[log.id],
                                          );
                                        }
                                      }}
                                      className="flex-1 bg-white dark:bg-zinc-800/50 border border-gray-300 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                                    />
                                    <motion.button
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                      onClick={() =>
                                        handleAddComment(
                                          log.id,
                                          commentTexts[log.id],
                                        )
                                      }
                                      disabled={
                                        !commentTexts[log.id]?.trim() ||
                                        addComment.isPending
                                      }
                                      className={`p-2.5 rounded-xl transition-all ${
                                        commentTexts[log.id]?.trim() &&
                                        !addComment.isPending
                                          ? "bg-primary text-white hover:bg-primary-hover shadow-md dark:shadow-primary/20"
                                          : "bg-gray-100 dark:bg-zinc-800/30 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                                      }`}
                                    >
                                      {addComment.isPending ? (
                                        <Loader2
                                          size={16}
                                          className="animate-spin"
                                        />
                                      ) : (
                                        <Send size={16} />
                                      )}
                                    </motion.button>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </motion.section>
      </div>
    </>
  );
};

export default Dashboard;
