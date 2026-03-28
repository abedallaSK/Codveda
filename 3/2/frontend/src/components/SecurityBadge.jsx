import React from "react";
import { ShieldCheck, ShieldAlert, Shield } from "lucide-react";

const SecurityBadge = ({ level = "secure" }) => {
  const config = {
    secure: {
      icon: ShieldCheck,
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-50 dark:bg-green-500/10",
      border: "border-green-200 dark:border-green-500/20",
      text: "Secure",
    },
    warning: {
      icon: ShieldAlert,
      color: "text-yellow-600 dark:text-yellow-400",
      bg: "bg-yellow-50 dark:bg-yellow-500/10",
      border: "border-yellow-200 dark:border-yellow-500/20",
      text: "Warning",
    },
    danger: {
      icon: Shield,
      color: "text-red-600 dark:text-red-400",
      bg: "bg-red-50 dark:bg-red-500/10",
      border: "border-red-200 dark:border-red-500/20",
      text: "At Risk",
    },
  };

  const {
    icon: Icon,
    color,
    bg,
    border,
    text,
  } = config[level] || config.secure;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${bg} ${border} border`}
    >
      <Icon size={14} className={color} />
      <span className={`text-xs font-medium ${color}`}>{text}</span>
    </div>
  );
};

export default SecurityBadge;
