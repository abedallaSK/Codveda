import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { Link } from "react-router-dom";
import { Mail, Lock, LogIn, Cpu, Loader2, Eye, EyeOff } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login, loginWithGoogle, authLoading } = useAuth();
  const { lang } = useSettings();

  const t =
    {
      en,
      ar,
      he,
    }[lang] || en;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    await login(email, password);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-lg dark:shadow-2xl relative overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 flex items-center justify-center text-primary shadow-lg shadow-primary/10 dark:shadow-primary/20">
            <Cpu size={32} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent mb-2">
          {t.loginTitle}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 font-mono text-xs uppercase tracking-widest">
          {t.loginSubtitle || "Secure Session Entry"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4 pointer-events-none"
              size={18}
            />
            <input
              type="email"
              placeholder={t.email}
              autoComplete="email"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-mono"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={authLoading}
            />
          </div>

          <div className="space-y-2">
            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4 pointer-events-none"
                size={18}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={t.password}
                autoComplete="current-password"
                className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-12 rtl:pl-12 rtl:pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-mono"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={authLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-primary transition-colors rtl:right-auto rtl:left-4 z-10"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link 
                to="/forgot-password" 
                className="text-xs text-primary hover:text-primary-light hover:underline transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 mt-6 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {authLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Validating...
              </>
            ) : (
              <>
                <LogIn size={20} />
                {t.login}
              </>
            )}
          </button>

          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-gray-200 dark:border-zinc-800 w-full"></div>
            <span className="bg-white dark:bg-zinc-900 px-4 text-xs tracking-widest text-gray-500 uppercase font-mono absolute">
              OR
            </span>
          </div>

          <div className="flex justify-center flex-col gap-2 relative z-20 overflow-hidden">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                loginWithGoogle(credentialResponse.credential);
              }}
              onError={() => {
                toast.error("Google Login Failed. Please check console.");
              }}
              useOneTap
              shape="pill"
              theme={document.documentElement.classList.contains("dark") ? "filled_black" : "outline"}
            />
          </div>
        </form>

        <p className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          {t.noAccount}{" "}
          <Link to="/register" className="text-primary hover:underline font-medium">
            {t.register}
          </Link>
        </p>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/10 dark:bg-primary/20 blur-[100px] pointer-events-none"></div>
    </motion.div>
  );
};

export default Login;
