import React, { useState } from "react";
import { motion } from "framer-motion";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useSettings } from "../context/SettingsContext";
import { Link } from "react-router-dom";
import { Mail, Lock, User, UserPlus, Loader2, Eye, EyeOff, ShieldCheck, ShieldAlert } from "lucide-react";
import en from "../locales/en.json";
import ar from "../locales/ar.json";
import he from "../locales/he.json";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, loginWithGoogle, authLoading } = useAuth();
  const { lang } = useSettings();

  const t = { en, ar, he }[lang] || en;

  // Visual Password Strength checking
  const calculateStrength = (pass) => {
    let score = 0;
    if (pass.length > 5) score += 1; // Allows 123456 as weak
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };
  
  const strengthScore = calculateStrength(password);
  
  const getStrengthLabel = () => {
    if (password.length === 0) return { label: "", color: "bg-gray-200 dark:bg-zinc-800" };
    if (strengthScore <= 1) return { label: "Weak", color: "bg-red-500", text: "text-red-500" };
    if (strengthScore === 2 || strengthScore === 3) return { label: "Fair", color: "bg-yellow-500", text: "text-yellow-500" };
    return { label: "Strong", color: "bg-green-500", text: "text-green-500" };
  };

  const strengthData = getStrengthLabel();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
       toast.error("Please fill out all required fields.");
       return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    
    // We allow submission even if weak, for the requested test case ("123456").
    await register(name, email, password, phone);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-lg dark:shadow-2xl relative overflow-hidden"
    >
      <div className="relative z-10 w-full">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 flex items-center justify-center text-primary shadow-lg shadow-primary/10 dark:shadow-primary/20">
            <UserPlus size={32} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent mb-2">
          {t.registerTitle}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-6 font-mono text-xs uppercase tracking-widest">
          {t.registerSubtitle || "Create Secure Account"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 rtl:left-auto rtl:right-4 pointer-events-none" size={18} />
            <input
              type="text"
              name="name"
              placeholder={t.name}
              autoComplete="name"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary transition-all font-mono"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={authLoading}
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" size={18} />
            <input
              type="email"
              name="email"
              placeholder={t.email}
              autoComplete="email"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary transition-all font-mono"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={authLoading}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create Password"
              autoComplete="new-password"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary transition-all font-mono"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={authLoading}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors z-10">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Password Strength Meter */}
          {password.length > 0 && (
            <div className="flex items-center gap-2 mt-2 px-1 transition-all">
                <div className="flex-1 flex gap-1 h-1.5 rounded-full overflow-hidden">
                   <div className={`h-full flex-1 ${strengthScore >= 1 ? strengthData.color : 'bg-gray-200 dark:bg-zinc-800'}`}></div>
                   <div className={`h-full flex-1 ${strengthScore >= 2 ? strengthData.color : 'bg-gray-200 dark:bg-zinc-800'}`}></div>
                   <div className={`h-full flex-1 ${strengthScore >= 4 ? strengthData.color : 'bg-gray-200 dark:bg-zinc-800'}`}></div>
                </div>
                <span className={`text-[10px] font-mono uppercase tracking-widest ${strengthData.text}`}>
                    {strengthData.label}
                </span>
            </div>
          )}

          <div className="relative">
             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" size={18} />
             <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              autoComplete="new-password"
              className={`w-full bg-gray-50 dark:bg-zinc-800/50 border rounded-2xl py-3 pl-12 pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-1 transition-all font-mono ${confirmPassword && confirmPassword !== password ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-white/10 focus:border-primary focus:ring-primary/20'}`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={authLoading}
            />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors z-10">
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <input
              type="tel"
              name="phone"
              placeholder={t.phone}
              autoComplete="tel"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 px-4 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-mono"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={authLoading}
            />
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 mt-6 active:scale-95 disabled:opacity-50 tracking-wide"
          >
            {authLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Encrypting...
              </>
            ) : (
              <>
                <ShieldCheck size={20} />
                Create Account
              </>
            )}
          </button>
          
          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-gray-200 dark:border-zinc-800 w-full"></div>
            <span className="bg-white dark:bg-zinc-900 px-4 text-xs tracking-widest text-gray-500 uppercase font-mono absolute">
              OR
            </span>
          </div>

          <div className="mt-4 flex justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => loginWithGoogle(credentialResponse.credential)}
              onError={() => toast.error("Google Registration Failed")}
              text="signup_with"
              shape="pill"
              theme={document.documentElement.classList.contains("dark") ? "filled_black" : "outline"}
            />
          </div>
        </form>

        <p className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          {t.haveAccount}{" "}
          <Link to="/login" className="text-primary hover:underline font-medium">
            {t.login}
          </Link>
        </p>
      </div>

      <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-primary/10 dark:bg-primary/20 blur-[100px] pointer-events-none"></div>
    </motion.div>
  );
};

export default Register;
