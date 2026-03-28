import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Copy, Eye, EyeOff, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";

const TokenDisplay = ({ title, token, onRefresh, canRefresh = false }) => {
  const [showToken, setShowToken] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      toast.success("Copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy");
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900/40 border border-gray-200 dark:border-white/10 rounded-2xl p-5 shadow-sm dark:shadow-none">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
          <ShieldCheck size={16} className="text-primary" />
          {title}
        </h3>
        <div className="flex gap-2">
          {canRefresh && onRefresh && (
            <button
              onClick={onRefresh}
              className="text-xs text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
            >
              <RefreshCw size={12} />
              Refresh
            </button>
          )}
          <button
            onClick={() => setShowToken(!showToken)}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center gap-1 transition-colors"
          >
            {showToken ? <EyeOff size={12} /> : <Eye size={12} />}
            {showToken ? "Hide" : "Show"}
          </button>
          <button
            onClick={handleCopy}
            className="text-xs text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
          >
            <Copy size={12} />
            Copy
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showToken ? (
          <motion.textarea
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            readOnly
            value={token || "No token available"}
            className="w-full h-24 rounded-xl bg-gray-50 dark:bg-zinc-800/50 p-3 text-xs font-mono text-gray-700 dark:text-gray-300 overflow-auto resize-none border border-gray-200 dark:border-white/10 focus:border-primary focus:outline-none transition-colors"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-24 rounded-xl bg-gray-50 dark:bg-zinc-800/50 flex items-center justify-center border border-gray-200 dark:border-white/10"
          >
            <span className="text-gray-500 dark:text-gray-400 text-sm">
              Token hidden
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TokenDisplay;
