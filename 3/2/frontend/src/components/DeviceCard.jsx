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
} from "lucide-react";

const DeviceCard = ({ device, isCurrent, onTrust, onRevoke }) => {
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
          ? "bg-primary/5 border-primary/30 dark:bg-primary/10 dark:border-primary/40"
          : "bg-white border-gray-200 hover:border-gray-300 dark:bg-zinc-900/40 dark:border-white/10 dark:hover:border-white/20"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`p-3 rounded-xl ${
              isCurrent
                ? "bg-primary/10 text-primary dark:bg-primary/20"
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
              {device.browser}
            </p>
          </div>
        </div>

        {isCurrent && (
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium dark:bg-primary/20">
            Current Device
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <MapPin size={14} />
          <span>
            {device.city}, {device.country}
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
            className="flex-1 py-2 bg-primary/10 text-primary text-sm rounded-xl hover:bg-primary/20 transition-colors dark:bg-primary/20 dark:hover:bg-primary/30"
          >
            Trust
          </button>
        )}
        {!isCurrent && (
          <button
            onClick={() => onRevoke(device.id)}
            className="flex-1 py-2 bg-red-50 text-red-600 text-sm rounded-xl hover:bg-red-100 transition-colors dark:bg-red-500/20 dark:text-red-400 dark:hover:bg-red-500/30 flex items-center justify-center gap-2"
          >
            <Trash2 size={14} />
            Revoke
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default DeviceCard;
