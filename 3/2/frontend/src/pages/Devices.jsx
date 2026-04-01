// pages/Devices.jsx

import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useDevices } from "../hooks/useDevices";
import { useSettings } from "../context/SettingsContext";
import DeviceCard from "../components/DeviceCard";
import { ArrowLeft, Monitor, Trash2, AlertTriangle, LogOut } from "lucide-react";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Devices = () => {
  const { deviceId, logout } = useAuth();
  const { devices, isLoading, trustDevice, revokeDevice, removeDevice, revokeAllDevices } = useDevices();
  const { lang } = useSettings();
  const navigate = useNavigate();

  const t = { en, ar, he }[lang] || en;

  // ✅ Pass the mutate function, not the whole mutation object
  const handleTrust = (id) => {
    if (window.confirm(t.trustDevice || "Trust this device?")) {
      trustDevice.mutate(id);
    }
  };

  const handleRevoke = (id) => {
    if (window.confirm(t.revokeDevice || "Logout from this device?")) {
      revokeDevice.mutate(id);
    }
  };

  const handleRemove = (id) => {
    if (window.confirm(t.removeDevice || "Remove this device permanently?")) {
      removeDevice.mutate(id);
    }
  };

  const handleRevokeAll = () => {
    if (window.confirm(t.revokeAll || "Logout from all other devices?")) {
      revokeAllDevices.mutate();
    }
  };

  const getCurrentDeviceId = () => {
    return deviceId;
  };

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
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              {t.devices || "Devices"}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {t.manageDevices || "Manage your trusted devices"}
            </p>
          </div>
        </div>

        <button
          onClick={handleRevokeAll}
          disabled={revokeAllDevices.isPending}
          className="px-4 py-2 bg-red-100 dark:bg-red-500/20 hover:bg-red-200 dark:hover:bg-red-500/30 text-red-600 dark:text-red-400 rounded-xl transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
        >
          <LogOut size={16} />
          {revokeAllDevices.isPending ? "..." : (t.revokeAll || "Logout All Others")}
        </button>
      </motion.header>

      {/* Warning Box */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-xl flex items-start gap-3"
      >
        <AlertTriangle size={20} className="text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-yellow-700 dark:text-yellow-400">
          <p className="font-medium mb-1">Security Notice</p>
          <p>
            Logging out from a device will invalidate its session. 
            Removing a device will delete it from your device list permanently.
          </p>
        </div>
      </motion.div>

      {/* Device List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"></div>
        </div>
      ) : devices?.length === 0 ? (
        <div className="text-center py-20">
          <Monitor
            size={48}
            className="mx-auto mb-4 text-gray-400 dark:text-gray-500"
          />
          <p className="text-gray-500 dark:text-gray-400">{t.noDevices || "No devices found"}</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Your devices will appear here after you log in from them
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {devices.map((device) => {
            const isCurrent = device.deviceId === getCurrentDeviceId() || device.isCurrentDevice;
            
            return (
              <DeviceCard
                key={device.id}
                device={device}
                isCurrent={isCurrent}
                // ✅ Pass the handler functions, NOT the mutation objects
                onTrust={handleTrust}
                onRevoke={handleRevoke}
                onRemove={handleRemove}
                // ✅ Pass loading states separately
                isTrustLoading={trustDevice.isPending}
                isRevokeLoading={revokeDevice.isPending}
                isRemoveLoading={removeDevice.isPending}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Devices;