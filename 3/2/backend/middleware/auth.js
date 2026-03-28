const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Device = require("../models/Device");
const { logAuthEvent, logSecurityEvent } = require("./logger");

// Protect routes - verify access token
const protect = async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    logSecurityEvent("NO_TOKEN_PROVIDED", "warn", {
      path: req.path,
      ip: req.ip,
    });
    return res.status(401).json({
      success: false,
      message: "Not authorized, no token provided",
    });
  }

  try {
    // Verify access token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // Find user
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ["password", "refreshTokens"] },
    });

    if (!user) {
      logSecurityEvent("USER_NOT_FOUND_TOKEN", "error", {
        userId: decoded.id,
        ip: req.ip,
      });
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      logSecurityEvent("INACTIVE_USER_ACCESS", "warn", {
        userId: user.id,
        ip: req.ip,
      });
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
      });
    }

    // Attach user to request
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
      ip: req.ip,
    });
    return res.status(401).json({
      success: false,
      message: "Not authorized, token verification failed",
    });
  }
};

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password", "refreshTokens"] },
      });
    } catch (error) {
      // Token invalid, but continue without user
      req.user = null;
    }
  }

  next();
};

// Admin only middleware
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    logSecurityEvent("UNAUTHORIZED_ADMIN_ACCESS", "warn", {
      userId: req.user?.id,
      path: req.path,
      ip: req.ip,
    });
    res.status(403).json({
      success: false,
      message: "Not authorized as admin",
    });
  }
};

// Verify device is registered
const verifyDevice = async (req, res, next) => {
  const deviceId = req.headers["x-device-id"];

  if (!deviceId) {
    return res.status(400).json({
      success: false,
      message: "Device ID required",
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
        deviceId,
        ip: req.ip,
      });
      return res.status(403).json({
        success: false,
        message: "Device not registered",
        errorCode: "DEVICE_NOT_REGISTERED",
      });
    }

    req.device = device;
    next();
  } catch (error) {
    logSecurityEvent("DEVICE_VERIFICATION_ERROR", "error", {
      error: error.message,
      deviceId,
    });
    res.status(500).json({
      success: false,
      message: "Device verification failed",
    });
  }
};

module.exports = {
  protect,
  optionalAuth,
  admin,
  verifyDevice,
};
