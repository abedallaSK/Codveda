import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Lock, Hash, Loader2, ArrowLeft, Eye, EyeOff } from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initialEmail = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!otp || !newPassword || !confirmPassword) {
      toast.error("Please fill out all fields");
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/reset-password", { 
          email: initialEmail, 
          otp, 
          newPassword 
      });
      toast.success("Password reset securely! You can now login.");
      navigate("/login");
    } catch (err) {
      const msg = err.response?.data?.message || "Invalid OTP or reset failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!initialEmail) {
      return (
          <div className="text-center">
             <h2 className="text-white text-xl mb-4">Unauthorized Access</h2>
             <Link to="/forgot-password" className="text-primary hover:underline">Return to Forgot Password</Link>
          </div>
      );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl relative overflow-hidden"
    >
      <div className="relative z-10 w-full">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2">
          Reset Credentials
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 font-mono text-xs uppercase tracking-widest leading-relaxed">
          Enter the 6-digit OTP sent to {initialEmail.substring(0, 3)}...@{initialEmail.split('@')[1]}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="6-Digit OTP"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/20 transition-all font-mono tracking-widest text-center"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              disabled={loading}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-12 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/20 transition-all font-mono"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={loading}
              required
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-500 transition-colors">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm New Password"
              className={`w-full bg-gray-50 dark:bg-zinc-800/50 border rounded-2xl py-3 pl-12 pr-12 text-gray-900 dark:text-gray-200 focus:outline-none transition-all font-mono ${confirmPassword && confirmPassword !== newPassword ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 dark:border-white/10 focus:border-green-500 focus:ring-green-500/20'}`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              required
            />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-500 transition-colors">
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 mt-6 active:scale-95 disabled:opacity-50 tracking-wide"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : "Finalize Reset"}
          </button>
        </form>

        <Link to="/login" className="flex items-center justify-center gap-2 mt-8 text-gray-500 hover:text-green-500 transition-colors text-sm font-medium">
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>

      <div className="absolute -right-20 -top-20 w-64 h-64 bg-green-500/10 dark:bg-green-500/20 blur-[100px] pointer-events-none"></div>
    </motion.div>
  );
};

export default ResetPassword;
