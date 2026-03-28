const express = require("express");
const router = express.Router();
const Device = require("../models/Device");
const jwt = require("jsonwebtoken");

// Middleware to get user from token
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

// @GET /api/devices
router.get("/", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const devices = await Device.findAll({
      where: { userId },
      order: [["lastActiveAt", "DESC"]],
      attributes: { exclude: ["refreshTokens"] },
    });

    res.json({
      success: true,
      data: { devices },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @PUT /api/devices/:id/trust
router.put("/:id/trust", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const device = await Device.findOne({
      where: { id: req.params.id, userId },
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    device.isTrusted = true;
    await device.save();

    res.json({
      success: true,
      message: "Device trusted",
      data: { device },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @DELETE /api/devices/:id
router.delete("/:id", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const device = await Device.findOne({
      where: { id: req.params.id, userId },
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: "Device not found",
      });
    }

    device.refreshTokens = [];
    device.isActive = false;
    await device.save();

    res.json({
      success: true,
      message: "Device revoked",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @DELETE /api/devices/all
router.delete("/all", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await Device.update(
      { isActive: false, refreshTokens: [] },
      { where: { userId } },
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
