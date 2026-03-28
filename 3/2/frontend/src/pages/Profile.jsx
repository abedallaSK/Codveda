import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Save,
  Lock,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const { lang } = useSettings();
  const navigate = useNavigate();

  const t = { en, ar, he }[lang] || en;

  const [formData, setFormData] = useState({
    name: user?.name || "",
    bio: user?.bio || "",
    phone: user?.phone || "",
    avatar: user?.avatar || "",
    preferredLang: user?.preferredLang || "en",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [saving, setSaving] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(formData);
    } catch (error) {
      // Error handled in updateProfile
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error(t.passwordsDoNotMatch || "Passwords do not match");
      return;
    }
    try {
      await changePassword(
        passwordData.currentPassword,
        passwordData.newPassword,
      );
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setShowPasswordForm(false);
    } catch (error) {
      // Error handled in changePassword
    }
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
        className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200 dark:border-white/10"
      >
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
            {t.profile}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {t.updateProfile}
          </p>
        </div>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Form */}
        <motion.form
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handleSave}
          className="space-y-4"
        >
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4"
              size={18}
            />
            <input
              type="text"
              placeholder={t.name}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4"
              size={18}
            />
            <input
              type="email"
              value={user?.email || ""}
              disabled
              className="w-full bg-gray-100 dark:bg-zinc-800/30 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-gray-500 dark:text-gray-500 focus:outline-none cursor-not-allowed"
            />
          </div>

          <div className="relative">
            <Phone
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4"
              size={18}
            />
            <input
              type="tel"
              placeholder={t.phone}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>

          <textarea
            placeholder={t.bio}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none h-32"
          />

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? t.saving : t.save}
          </button>
        </motion.form>

        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="p-5 bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-200 dark:border-white/10">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
              <ShieldCheck size={16} className="text-primary" />
              {t.accountStatus}
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  {t.verified}
                </span>
                <span
                  className={
                    user?.isVerified
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }
                >
                  {user?.isVerified ? t.enabled : t.disabled}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  {t.active}
                </span>
                <span
                  className={
                    user?.isActive
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }
                >
                  {user?.isActive ? t.enabled : t.disabled}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">
                  {t.accessTier}
                </span>
                <span className="text-primary font-semibold">
                  {user?.role || "user"}
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-gray-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-200 dark:border-white/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Lock size={16} className="text-primary" />
                {t.security}
              </h3>
              <button
                onClick={() => setShowPasswordForm(!showPasswordForm)}
                className="text-xs text-primary hover:text-primary-dark"
              >
                {t.changePassword}
              </button>
            </div>

            {showPasswordForm && (
              <form onSubmit={handleChangePassword} className="space-y-3">
                <input
                  type="password"
                  placeholder={t.currentPassword}
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                />
                <input
                  type="password"
                  placeholder={t.newPassword}
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                />
                <input
                  type="password"
                  placeholder={t.confirmPassword}
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
                />
                <button
                  type="submit"
                  className="w-full bg-primary/10 dark:bg-primary/20 text-primary text-sm py-2.5 rounded-xl hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
                >
                  {t.changePassword}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
