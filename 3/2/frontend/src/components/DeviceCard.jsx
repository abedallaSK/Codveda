// components/DeviceCard.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  MapPin,
  Clock,
  ShieldCheck,
  Shield,
  Trash2,
  CheckCircle,
  LogOut,
} from "lucide-react";

const DeviceCard = ({ 
  device, 
  isCurrent, 
  onTrust, 
  onRevoke, 
  onRemove,
  isTrustLoading,
  isRevokeLoading,
  isRemoveLoading,
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Unknown";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 rounded-2xl border transition-all shadow-sm ${
        isCurrent
          ? "bg-blue-50 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700"
          : "bg-white border-gray-200 hover:border-gray-300 dark:bg-zinc-900/40 dark:border-white/10 dark:hover:border-white/20"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`p-3 rounded-xl ${
              isCurrent
                ? "bg-blue-100 text-blue-600 dark:bg-blue-800/30 dark:text-blue-400"
                : "bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            <Monitor size={20} />
          </div>
          <div>
            <h3 className="text-gray-900 dark:text-gray-200 font-medium">
              {device.deviceName || "Unknown Device"}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {device.browser} {device.os && `on ${device.os}`}
            </p>
          </div>
        </div>

        {isCurrent && (
          <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-full font-medium dark:bg-blue-800/30 dark:text-blue-400">
            Current Device
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <MapPin size={14} />
          <span>
            {device.city || "Unknown"}, {device.country || "Unknown"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} />
          <span>IP: {device.ip || "Unknown"}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} />
          <span>Last active: {formatDate(device.lastActiveAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          {device.isTrusted ? (
            <>
              <CheckCircle
                size={14}
                className="text-green-600 dark:text-green-500"
              />
              <span className="text-green-600 dark:text-green-500">
                Trusted Device
              </span>
            </>
          ) : (
            <>
              <Shield size={14} className="text-gray-400 dark:text-gray-500" />
              <span>Not Trusted</span>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-white/10">
        {!device.isTrusted && !isCurrent && (
          <button
            onClick={() => onTrust(device.id)}
            disabled={isTrustLoading}
            className="flex-1 py-2 bg-green-50 text-green-600 text-sm rounded-xl hover:bg-green-100 transition-colors dark:bg-green-500/20 dark:text-green-400 dark:hover:bg-green-500/30 disabled:opacity-50"
          >
            {isTrustLoading ? "..." : "Trust"}
          </button>
        )}
        {!isCurrent && (
          <>
            <button
              onClick={() => onRevoke(device.id)}
              disabled={isRevokeLoading}
              className="flex-1 py-2 bg-orange-50 text-orange-600 text-sm rounded-xl hover:bg-orange-100 transition-colors dark:bg-orange-500/20 dark:text-orange-400 dark:hover:bg-orange-500/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <LogOut size={14} />
              {isRevokeLoading ? "..." : "Logout"}
            </button>
            <button
              onClick={() => onRemove(device.id)}
              disabled={isRemoveLoading}
              className="px-3 py-2 bg-red-50 text-red-600 text-sm rounded-xl hover:bg-red-100 transition-colors dark:bg-red-500/20 dark:text-red-400 dark:hover:bg-red-500/30 disabled:opacity-50"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default DeviceCard;