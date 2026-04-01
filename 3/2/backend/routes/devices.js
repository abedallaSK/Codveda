// routes/devices.js

const express = require("express");
const router = express.Router();
const Device = require("../models/Device");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
const { logSecurityEvent, logAuthEvent } = require("../middleware/logger");

// ============================================
// Middleware to get user from token
// ============================================
const getUserFromToken = async (req) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return null;

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    return decoded.id;
  } catch {
    return null;
  }
};

// ============================================
// @GET /api/devices
// ============================================
router.get("/", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    const currentDeviceId = req.headers["x-device-id"];

    const devices = await Device.findAll({
      where: { userId },
      order: [["lastActiveAt", "DESC"]],
      attributes: { exclude: ["refreshTokens"] },
    });

    const devicesWithCurrentFlag = devices.map((device) => {
      const deviceData = device.get({ plain: true });
      deviceData.isCurrentDevice = deviceData.deviceId === currentDeviceId;
      return deviceData;
    });

    res.json({
      success: true,
      data: {
        devices: devicesWithCurrentFlag,
        currentDeviceId,
      },
    });
  } catch (err) {
    logSecurityEvent("GET_DEVICES_ERROR", "error", {
      error: err.message,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    res.status(500).json({
      success: false,
      message: "Failed to fetch devices",
      errorCode: "SERVER_ERROR",
    });
  }
});

// ============================================
// @PUT /api/devices/:id/trust
// ============================================
router.put("/:id/trust", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    const device = await Device.findOne({
      where: { id: req.params.id, userId },
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
        errorCode: "DEVICE_NOT_FOUND",
      });
    }

    device.isTrusted = true;
    await device.save();

    logAuthEvent("DEVICE_TRUSTED", userId, {
      deviceId: device.deviceId,
      ip: req.ip,
    });

    res.json({
      success: true,
      message: "Device trusted",
      data: { device },
    });
  } catch (err) {
    logSecurityEvent("TRUST_DEVICE_ERROR", "error", {
      error: err.message,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    res.status(500).json({
      success: false,
      message: "Failed to trust device",
      errorCode: "SERVER_ERROR",
    });
  }
});

// ============================================
// @DELETE /api/devices/:id/revoke
// ============================================
router.delete("/:id/revoke", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);
    const currentDeviceId = req.headers["x-device-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    const device = await Device.findOne({
      where: { id: req.params.id, userId },
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
        errorCode: "DEVICE_NOT_FOUND",
      });
    }

    if (device.deviceId === currentDeviceId) {
      return res.status(400).json({
        success: false,
        message: "Cannot logout from current device",
        errorCode: "CANNOT_REVOKE_CURRENT_DEVICE",
      });
    }

    const oldTokens = device.refreshTokens || [];
    console.log(`📋 Revoking device ${device.deviceId}, tokens: ${oldTokens.length}`);

    device.refreshTokens = [];
    device.isActive = false;
    device.isTrusted = false;
    device.lastActiveAt = new Date();
    await device.save();

    console.log(`✅ Device ${device.deviceId} marked as inactive`);

    const user = await User.findByPk(userId);
    if (user && user.refreshTokens?.length > 0) {
      user.refreshTokens = user.refreshTokens.filter((t) => !oldTokens.includes(t));
      await user.save();
      console.log(`✅ User refreshTokens updated: ${user.refreshTokens.length}`);
    }

    logAuthEvent("DEVICE_REVOKED", userId, {
      deviceId: device.deviceId,
      deviceName: device.deviceName,
      ip: req.ip,
      tokensInvalidated: oldTokens.length,
    });

    res.json({
      success: true,
      message: "Device logged out successfully",
      data: {
        deviceId: device.deviceId,
        tokensInvalidated: oldTokens.length,
      },
    });
  } catch (err) {
    logSecurityEvent("REVOKE_DEVICE_ERROR", "error", {
      error: err.message,
      errorStack: err.stack,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    console.error("❌ Revoke device error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to logout device",
      errorCode: "SERVER_ERROR",
      details: err.message,
    });
  }
});

// ============================================
// @DELETE /api/devices/:id/remove
// ============================================
router.delete("/:id/remove", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);
    const currentDeviceId = req.headers["x-device-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    const device = await Device.findOne({
      where: { id: req.params.id, userId },
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
        errorCode: "DEVICE_NOT_FOUND",
      });
    }

    if (device.deviceId === currentDeviceId) {
      return res.status(400).json({
        success: false,
        message: "Cannot remove current device",
        errorCode: "CANNOT_REMOVE_CURRENT_DEVICE",
      });
    }

    const deviceId = device.deviceId;
    const deviceName = device.deviceName;
    const oldTokens = device.refreshTokens || [];

    device.refreshTokens = [];
    device.isActive = false;
    await device.save();

    const user = await User.findByPk(userId);
    if (user && user.refreshTokens?.length > 0) {
      user.refreshTokens = user.refreshTokens.filter((t) => !oldTokens.includes(t));
      await user.save();
    }

    await device.destroy();

    logAuthEvent("DEVICE_REMOVED", userId, {
      deviceId,
      deviceName,
      ip: req.ip,
      tokensInvalidated: oldTokens.length,
    });

    res.json({
      success: true,
      message: "Device removed successfully",
      data: {
        deviceId,
        removed: true,
      },
    });
  } catch (err) {
    logSecurityEvent("REMOVE_DEVICE_ERROR", "error", {
      error: err.message,
      errorStack: err.stack,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    console.error("❌ Remove device error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to remove device",
      errorCode: "SERVER_ERROR",
      details: err.message,
    });
  }
});

// ============================================
// @DELETE /api/devices/all-other
// ============================================
router.delete("/all-other", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);
    const currentDeviceId = req.headers["x-device-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    if (!currentDeviceId) {
      return res.status(400).json({
        success: false,
        message: "Current device ID required",
        errorCode: "MISSING_DEVICE_ID",
      });
    }

    const [updatedCount] = await Device.update(
      {
        isActive: false,
        refreshTokens: [],
        isTrusted: false,
      },
      {
        where: {
          userId,
          deviceId: { [Op.ne]: currentDeviceId },
        },
      }
    );

    logAuthEvent("ALL_OTHER_DEVICES_REVOKED", userId, {
      updatedCount,
      currentDeviceId,
      ip: req.ip,
    });

    res.json({
      success: true,
      message: `Logged out from ${updatedCount} other device(s)`,
      data: { updatedCount },
    });
  } catch (err) {
    logSecurityEvent("REVOKE_ALL_DEVICES_ERROR", "error", {
      error: err.message,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    res.status(500).json({
      success: false,
      message: "Failed to logout from other devices",
      errorCode: "SERVER_ERROR",
    });
  }
});

// ============================================
// @DELETE /api/devices/all-other/remove
// ============================================
router.delete("/all-other/remove", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);
    const currentDeviceId = req.headers["x-device-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    if (!currentDeviceId) {
      return res.status(400).json({
        success: false,
        message: "Current device ID required",
        errorCode: "MISSING_DEVICE_ID",
      });
    }

    const devicesToRemove = await Device.findAll({
      where: {
        userId,
        deviceId: { [Op.ne]: currentDeviceId },
      },
    });

    const count = devicesToRemove.length;

    await Device.destroy({
      where: {
        userId,
        deviceId: { [Op.ne]: currentDeviceId },
      },
    });

    logAuthEvent("ALL_OTHER_DEVICES_REMOVED", userId, {
      removedCount: count,
      currentDeviceId,
      ip: req.ip,
    });

    res.json({
      success: true,
      message: `Removed ${count} other device(s)`,
      data: { removedCount: count },
    });
  } catch (err) {
    logSecurityEvent("REMOVE_ALL_DEVICES_ERROR", "error", {
      error: err.message,
      userId: await getUserFromToken(req),
      ip: req.ip,
    });

    res.status(500).json({
      success: false,
      message: "Failed to remove other devices",
      errorCode: "SERVER_ERROR",
    });
  }
});

// ============================================
// Legacy /:id endpoint - DEPRECATED
// ============================================
router.delete("/:id", async (req, res) => {
  return res.status(410).json({
    success: false,
    message: "This endpoint is deprecated. Use /:id/revoke or /:id/remove instead",
    errorCode: "DEPRECATED_ENDPOINT",
  });
});

// ============================================
// Legacy /all endpoint
// ============================================
router.delete("/all", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
        errorCode: "UNAUTHORIZED",
      });
    }

    await Device.update(
      { isActive: false, refreshTokens: [] },
      { where: { userId } }
    );

    res.json({
      success: true,
      message: "All devices revoked",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;