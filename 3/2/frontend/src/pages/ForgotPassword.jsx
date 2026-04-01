import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, KeyRound, Loader2 } from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      toast.success("OTP sent to your email!");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to send reset email";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl relative overflow-hidden"
    >
      <div className="relative z-10 w-full">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
            <KeyRound size={32} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent mb-2">
          Forgot Password?
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 font-mono text-xs uppercase tracking-widest leading-relaxed">
          Enter the email associated with your account to receive a 6-digit OTP
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-white/10 rounded-2xl py-3 pl-12 pr-4 text-gray-900 dark:text-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all font-mono"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 tracking-wide"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : "Send Reset OTP"}
          </button>
        </form>

        <Link to="/login" className="flex items-center justify-center gap-2 mt-8 text-gray-500 hover:text-indigo-500 transition-colors text-sm font-medium">
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>

      <div className="absolute -left-20 -top-20 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/20 blur-[100px] pointer-events-none"></div>
    </motion.div>
  );
};

export default ForgotPassword;
