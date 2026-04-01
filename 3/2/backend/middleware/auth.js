// middleware/auth.js

const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Device = require("../models/Device");
const { logAuthEvent, logSecurityEvent } = require("./logger");

// ============================================
// Protect routes - verify access token
// ============================================
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    logSecurityEvent("NO_TOKEN_PROVIDED", "warn", {
      path: req.path,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
    return res.status(401).json({
      success: false,
      message: "Not authorized, no token provided",
      errorCode: "NO_TOKEN",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ["password", "refreshTokens", "resetPasswordToken", "resetPasswordExpires"] },
    });

    if (!user) {
      logSecurityEvent("USER_NOT_FOUND_TOKEN", "error", {
        userId: decoded.id,
        ip: req.ip,
      });
      return res.status(401).json({
        success: false,
        message: "User not found",
        errorCode: "USER_NOT_FOUND",
      });
    }

    if (!user.isActive) {
      logSecurityEvent("INACTIVE_USER_ACCESS", "warn", {
        userId: user.id,
        email: user.email,
        ip: req.ip,
      });
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED",
      });
    }

    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      logSecurityEvent("EXPIRED_TOKEN", "warn", {
        ip: req.ip,
        path: req.path,
      });
      return res.status(401).json({
        success: false,
        message: "Token expired",
        errorCode: "TOKEN_EXPIRED",
      });
    }

    if (error.name === "JsonWebTokenError") {
      logSecurityEvent("INVALID_TOKEN", "error", {
        ip: req.ip,
        path: req.path,
      });
      return res.status(401).json({
        success: false,
        message: "Invalid token",
        errorCode: "INVALID_TOKEN",
      });
    }

    logSecurityEvent("TOKEN_VERIFICATION_ERROR", "error", {
      error: error.message,
      errorStack: error.stack,
      ip: req.ip,
      path: req.path,
    });
    return res.status(401).json({
      success: false,
      message: "Not authorized, token verification failed",
      errorCode: "TOKEN_VERIFICATION_FAILED",
    });
  }
};

// ============================================
// Optional auth - doesn't fail if no token
// ============================================
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password", "refreshTokens", "resetPasswordToken", "resetPasswordExpires"] },
      });
    } catch (error) {
      req.user = null;
    }
  } else {
    req.user = null;
  }

  next();
};

// ============================================
// Admin only middleware
// ============================================
const admin = (req, res, next) => {
  if (!req.user) {
    logSecurityEvent("UNAUTHORIZED_ADMIN_ACCESS_NO_USER", "warn", {
      path: req.path,
      ip: req.ip,
    });
    return res.status(401).json({
      success: false,
      message: "Not authenticated",
      errorCode: "NOT_AUTHENTICATED",
    });
  }

  if (req.user.role === "admin") {
    next();
  } else {
    logSecurityEvent("UNAUTHORIZED_ADMIN_ACCESS", "warn", {
      userId: req.user.id,
      userEmail: req.user.email,
      userRole: req.user.role,
      path: req.path,
      ip: req.ip,
    });
    return res.status(403).json({
      success: false,
      message: "Not authorized as admin",
      errorCode: "ADMIN_ACCESS_DENIED",
    });
  }
};

// ============================================
// Verify device is registered
// ============================================
const verifyDevice = async (req, res, next) => {
  const deviceId = req.headers["x-device-id"];

  if (!deviceId) {
    logSecurityEvent("MISSING_DEVICE_ID", "warn", {
      userId: req.user?.id,
      path: req.path,
      ip: req.ip,
    });
    return res.status(400).json({
      success: false,
      message: "Device ID required",
      errorCode: "MISSING_DEVICE_ID",
    });
  }

  try {
    const device = await Device.findOne({
      where: {
        deviceId,
        userId: req.user.id,
        isActive: true,
      },
    });

    if (!device) {
      logSecurityEvent("UNREGISTERED_DEVICE_ACCESS", "warn", {
        userId: req.user.id,
        userEmail: req.user.email,
        deviceId,
        ip: req.ip,
      });
      return res.status(403).json({
        success: false,
        message: "Device not registered",
        errorCode: "DEVICE_NOT_REGISTERED",
      });
    }

    device.lastActiveAt = new Date();
    device.ip = req.ip;
    await device.save();

    req.device = device;
    next();
  } catch (error) {
    logSecurityEvent("DEVICE_VERIFICATION_ERROR", "error", {
      error: error.message,
      errorStack: error.stack,
      deviceId,
      userId: req.user?.id,
    });
    return res.status(500).json({
      success: false,
      message: "Device verification failed",
      errorCode: "DEVICE_VERIFICATION_FAILED",
    });
  }
};

// ============================================
// Export all middleware
// ============================================
module.exports = {
  protect,
  optionalAuth,
  admin,
  verifyDevice,
};