// routes/auth.js

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Device = require("../models/Device");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { getDeviceInfo } = require("../utils/deviceInfo");
const { OAuth2Client } = require("google-auth-library");
const nodemailer = require("nodemailer");
const { logSecurityEvent, logAuthEvent } = require("../middleware/logger");

// ✅ Initialize Google OAuth Client
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ============================================
// Generate Tokens
// ============================================
const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { id: userId },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRE || "15m" }
  );

  const refreshToken = jwt.sign(
    { id: userId },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRE || "7d" }
  );

  return { accessToken, refreshToken };
};

// ============================================
// Device Tracking Utility Function
// ============================================
const handleDeviceTracking = async (req, user, refreshToken) => {
  const deviceInfo = getDeviceInfo(req);
  let deviceId = req.headers["x-device-id"];

  let device;
  
  if (deviceId) {
    device = await Device.findOne({ 
      where: { userId: user.id, deviceId } 
    });
  }

  if (!device) {
    deviceId = deviceId || crypto.randomBytes(16).toString("hex");
    
    device = await Device.create({
      userId: user.id,
      deviceId,
      ip: deviceInfo.ip,
      ipHash: deviceInfo.ipHash,
      userAgent: deviceInfo.userAgent,
      browser: deviceInfo.browser,
      os: deviceInfo.os,
      deviceName: deviceInfo.deviceName,
      refreshTokens: [refreshToken],
      firstLoginAt: new Date(),
      lastActiveAt: new Date(),
      isActive: true,
    });
  } else {
    device.lastActiveAt = new Date();
    device.ip = deviceInfo.ip;
    device.ipHash = deviceInfo.ipHash;
    device.userAgent = deviceInfo.userAgent;
    device.browser = deviceInfo.browser;
    device.os = deviceInfo.os;
    device.deviceName = deviceInfo.deviceName;
    device.isActive = true;
    
    const tokens = device.refreshTokens || [];
    const filtered = tokens.filter((t) => t !== refreshToken);
    device.refreshTokens = [...filtered, refreshToken].slice(-5);
    
    await device.save();
  }

  return deviceId;
};

// ============================================
// @POST /api/auth/register
// ============================================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Name, email, and password are required",
        errorCode: "MISSING_FIELDS"
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid email format",
        errorCode: "INVALID_EMAIL"
      });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      logSecurityEvent("REGISTER_FAILED_EMAIL_EXISTS", "warn", {
        email,
        ip: req.ip,
      });
      return res.status(400).json({ 
        success: false, 
        message: "User already exists",
        errorCode: "USER_EXISTS"
      });
    }

    const user = await User.create({
      name, 
      email, 
      password, 
      phone, 
      role: "user", 
      isVerified: false, 
      isActive: true,
    });

    const { accessToken, refreshToken } = generateTokens(user.id);
    const deviceId = await handleDeviceTracking(req, user, refreshToken);

    user.refreshTokens = [refreshToken];
    user.lastLoginAt = new Date();
    await user.save();

    logAuthEvent("USER_REGISTERED", user.id, {
      email,
      deviceId,
      ip: req.ip,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        user: { 
          _id: user.id, 
          name: user.name, 
          email: user.email, 
          role: user.role, 
          isVerified: user.isVerified,
          avatar: user.avatar,
        },
        deviceId,
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    logSecurityEvent("REGISTER_ERROR", "error", {
      error: err.message,
      email: req.body.email,
      ip: req.ip,
    });

    res.status(500).json({ 
      success: false, 
      message: "Registration failed",
      errorCode: "SERVER_ERROR"
    });
  }
});

// ============================================
// @POST /api/auth/login
// ============================================
router.post("/login", async (req, res) => {
  try {
    const { email, password, deviceId } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Email and password are required",
        errorCode: "MISSING_CREDENTIALS"
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      logSecurityEvent("LOGIN_FAILED_USER_NOT_FOUND", "warn", {
        email,
        ip: req.ip,
      });
      return res.status(401).json({ 
        success: false, 
        message: "Invalid credentials",
        errorCode: "INVALID_CREDENTIALS"
      });
    }

    if (!user.isActive) {
      logSecurityEvent("LOGIN_FAILED_ACCOUNT_DEACTIVATED", "warn", {
        userId: user.id,
        email,
        ip: req.ip,
      });
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      logSecurityEvent("LOGIN_FAILED_WRONG_PASSWORD", "warn", {
        userId: user.id,
        email,
        ip: req.ip,
      });
      return res.status(401).json({ 
        success: false, 
        message: "Invalid credentials",
        errorCode: "INVALID_CREDENTIALS"
      });
    }

    const { accessToken, refreshToken } = generateTokens(user.id);
    const trackedDeviceId = await handleDeviceTracking(req, user, refreshToken);

    user.refreshTokens = [...(user.refreshTokens || []), refreshToken].slice(-5);
    user.lastLoginAt = new Date();
    await user.save();

    logAuthEvent("USER_LOGIN", user.id, {
      deviceId: trackedDeviceId,
      ip: req.ip,
    });

    res.json({
      success: true,
      message: "Login successful",
      data: {
        user: { 
          _id: user.id, 
          name: user.name, 
          email: user.email, 
          role: user.role, 
          avatar: user.avatar,
          isVerified: user.isVerified,
        },
        deviceId: trackedDeviceId,
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    logSecurityEvent("LOGIN_ERROR", "error", {
      error: err.message,
      email: req.body.email,
      ip: req.ip,
    });

    res.status(500).json({ 
      success: false, 
      message: "Login failed",
      errorCode: "SERVER_ERROR"
    });
  }
});

// ============================================
// @POST /api/auth/google
// ============================================
router.post("/google", async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({ 
        success: false, 
        message: "No Google token provided",
        errorCode: "MISSING_TOKEN"
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const { email, name, picture, sub: googleId } = ticket.getPayload();

    let user = await User.findOne({ where: { email } });

    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
        role: "user",
        isVerified: true,
        isActive: true,
      });

      logAuthEvent("USER_CREATED_GOOGLE", user.id, {
        email,
        googleId,
        ip: req.ip,
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      user.avatar = user.avatar || picture;
      await user.save();

      logAuthEvent("GOOGLE_ACCOUNT_LINKED", user.id, {
        email,
        googleId,
      });
    }

    if (!user.isActive) {
      logSecurityEvent("GOOGLE_LOGIN_ACCOUNT_DEACTIVATED", "warn", {
        userId: user.id,
        email,
        ip: req.ip,
      });
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    const { accessToken, refreshToken } = generateTokens(user.id);
    const deviceId = await handleDeviceTracking(req, user, refreshToken);

    user.refreshTokens = [...(user.refreshTokens || []), refreshToken].slice(-5);
    user.lastLoginAt = new Date();
    await user.save();

    logAuthEvent("USER_LOGIN_GOOGLE", user.id, {
      deviceId,
      ip: req.ip,
    });

    res.json({
      success: true,
      message: "Google login successful",
      data: {
        user: { 
          _id: user.id, 
          name: user.name, 
          email: user.email, 
          role: user.role, 
          avatar: user.avatar,
          isVerified: user.isVerified,
        },
        deviceId,
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    logSecurityEvent("GOOGLE_AUTH_ERROR", "error", {
      error: err.message,
      email: req.body.email,
      ip: req.ip,
    });

    console.error("Google Auth Error:", err);
    res.status(401).json({ 
      success: false, 
      message: "Invalid Google token",
      errorCode: "INVALID_GOOGLE_TOKEN"
    });
  }
});

// ============================================
// @POST /api/auth/refresh
// ============================================
router.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const deviceId = req.headers["x-device-id"];

    if (!refreshToken) {
      return res.status(401).json({ 
        success: false, 
        message: "No refresh token provided",
        errorCode: "MISSING_REFRESH_TOKEN"
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (verifyError) {
      return res.status(403).json({ 
        success: false, 
        message: "Invalid refresh token",
        errorCode: "INVALID_REFRESH_TOKEN"
      });
    }

    const user = await User.findByPk(decoded.id);

    if (!user) {
      logSecurityEvent("REFRESH_TOKEN_USER_NOT_FOUND", "warn", {
        userId: decoded.id,
        ip: req.ip,
      });
      return res.status(403).json({ 
        success: false, 
        message: "User not found",
        errorCode: "USER_NOT_FOUND"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    // ✅ CRITICAL: Check if token exists in user's refreshTokens
    if (!user.refreshTokens?.includes(refreshToken)) {
      logSecurityEvent("REFRESH_TOKEN_REVOKED", "warn", {
        userId: user.id,
        deviceId,
        ip: req.ip,
      });
      return res.status(403).json({ 
        success: false, 
        message: "Token has been revoked",
        errorCode: "TOKEN_REVOKED"
      });
    }

    // ✅ Check device if deviceId provided
    if (deviceId) {
      const device = await Device.findOne({ 
        where: { userId: user.id, deviceId } 
      });
      
      if (!device) {
        logSecurityEvent("REFRESH_TOKEN_DEVICE_NOT_FOUND", "warn", {
          userId: user.id,
          deviceId,
          ip: req.ip,
        });
        return res.status(403).json({ 
          success: false, 
          message: "Device not found or has been removed",
          errorCode: "DEVICE_NOT_FOUND"
        });
      }

      if (!device.isActive) {
        logSecurityEvent("REFRESH_TOKEN_DEVICE_INACTIVE", "warn", {
          userId: user.id,
          deviceId,
          ip: req.ip,
        });
        return res.status(403).json({ 
          success: false, 
          message: "Device has been deactivated",
          errorCode: "DEVICE_INACTIVE"
        });
      }

      if (!(device.refreshTokens || []).includes(refreshToken)) {
        logSecurityEvent("REFRESH_TOKEN_DEVICE_REVOKED", "warn", {
          userId: user.id,
          deviceId,
          ip: req.ip,
        });
        return res.status(403).json({ 
          success: false, 
          message: "Device has been revoked",
          errorCode: "DEVICE_REVOKED"
        });
      }
    }

    // ✅ Generate new tokens
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user.id);

    // ✅ Update device tokens
    if (deviceId) {
      const device = await Device.findOne({ 
        where: { userId: user.id, deviceId } 
      });
      
      if (device) {
        device.refreshTokens = (device.refreshTokens || [])
          .filter(t => t !== refreshToken)
          .concat(newRefreshToken)
          .slice(-5);
        device.lastActiveAt = new Date();
        await device.save();
      }
    }

    // ✅ Update user tokens
    user.refreshTokens = user.refreshTokens
      .filter((t) => t !== refreshToken)
      .concat(newRefreshToken)
      .slice(-5);
    await user.save();

    logAuthEvent("TOKEN_REFRESHED", user.id, {
      deviceId,
      ip: req.ip,
    });

    res.json({ 
      success: true, 
      message: "Token refreshed successfully",
      data: { accessToken, refreshToken: newRefreshToken } 
    });
  } catch (err) {
    logSecurityEvent("REFRESH_TOKEN_ERROR", "error", {
      error: err.message,
      ip: req.ip,
    });

    res.status(403).json({ 
      success: false, 
      message: "Invalid refresh token",
      errorCode: "INVALID_REFRESH_TOKEN"
    });
  }
});

// ============================================
// @POST /api/auth/logout
// ============================================
router.post("/logout", async (req, res) => {
  try {
    const { refreshToken, logoutAll } = req.body;
    const deviceId = req.headers["x-device-id"];

    if (refreshToken) {
      try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        const user = await User.findByPk(decoded.id);
        
        if (user) {
          if (logoutAll) {
            user.refreshTokens = [];
            await user.save();
            
            await Device.update(
              { isActive: false, refreshTokens: [] }, 
              { where: { userId: user.id } }
            );

            logAuthEvent("USER_LOGOUT_ALL_DEVICES", user.id, {
              email: user.email,
              ip: req.ip,
            });
          } else {
            user.refreshTokens = user.refreshTokens?.filter((t) => t !== refreshToken) || [];
            await user.save();
            
            if (deviceId) {
              const device = await Device.findOne({ 
                where: { userId: user.id, deviceId } 
              });
              
              if (device) {
                device.refreshTokens = (device.refreshTokens || [])
                  .filter(t => t !== refreshToken);
                
                if (device.refreshTokens.length === 0) {
                  device.isActive = false;
                }
                
                await device.save();
              }
            }

            logAuthEvent("USER_LOGOUT", user.id, {
              email: user.email,
              deviceId,
              ip: req.ip,
            });
          }
        }
      } catch (e) {
        console.warn("Invalid refresh token during logout, continuing...");
      }
    }

    res.json({ 
      success: true, 
      message: "Logged out successfully" 
    });
  } catch (err) {
    logSecurityEvent("LOGOUT_ERROR", "error", {
      error: err.message,
      ip: req.ip,
    });

    res.json({ 
      success: true, 
      message: "Logged out successfully" 
    });
  }
});

// ============================================
// @GET /api/auth/me
// ============================================
router.get("/me", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: "No token provided",
        errorCode: "MISSING_TOKEN"
      });
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findByPk(decoded.id, { 
      attributes: { 
        exclude: ["password", "refreshTokens", "resetPasswordToken", "resetPasswordExpires"] 
      } 
    });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found",
        errorCode: "USER_NOT_FOUND"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    res.json({ 
      success: true, 
      data: { ...user.get({ plain: true }) } 
    });
  } catch (err) {
    res.status(401).json({ 
      success: false, 
      message: "Invalid token",
      errorCode: "INVALID_TOKEN"
    });
  }
});

// ============================================
// @PUT /api/auth/profile
// ============================================
router.put("/profile", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: "No token provided",
        errorCode: "MISSING_TOKEN"
      });
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found",
        errorCode: "USER_NOT_FOUND"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    const { name, bio, avatar, preferredLang, phone } = req.body;
    
    user.name = name ?? user.name;
    user.bio = bio ?? user.bio;
    user.avatar = avatar ?? user.avatar;
    user.preferredLang = preferredLang ?? user.preferredLang;
    user.phone = phone ?? user.phone;

    if (req.body.password) {
      return res.status(400).json({ 
        success: false, 
        message: "Password cannot be updated via profile endpoint",
        errorCode: "INVALID_OPERATION"
      });
    }

    await user.save();

    logAuthEvent("PROFILE_UPDATED", user.id, {
      email: user.email,
      ip: req.ip,
    });

    res.json({ 
      success: true, 
      message: "Profile updated", 
      data: { 
        _id: user.id, 
        name: user.name, 
        email: user.email, 
        role: user.role, 
        bio: user.bio, 
        avatar: user.avatar, 
        preferredLang: user.preferredLang, 
        phone: user.phone 
      } 
    });
  } catch (err) {
    logSecurityEvent("PROFILE_UPDATE_ERROR", "error", {
      error: err.message,
      userId: req.user?.id,
      ip: req.ip,
    });

    res.status(500).json({ 
      success: false, 
      message: "Profile update failed",
      errorCode: "SERVER_ERROR"
    });
  }
});

// ============================================
// @PUT /api/auth/change-password
// ============================================
router.put("/change-password", async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: "No token provided",
        errorCode: "MISSING_TOKEN"
      });
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found",
        errorCode: "USER_NOT_FOUND"
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is deactivated",
        errorCode: "ACCOUNT_DEACTIVATED"
      });
    }

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: "Current password and new password are required",
        errorCode: "MISSING_FIELDS"
      });
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      logSecurityEvent("PASSWORD_CHANGE_FAILED_WRONG_PASSWORD", "warn", {
        userId: user.id,
        email: user.email,
        ip: req.ip,
      });
      return res.status(401).json({ 
        success: false, 
        message: "Incorrect password",
        errorCode: "INVALID_PASSWORD"
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: "New password must be different from current password",
        errorCode: "SAME_PASSWORD"
      });
    }

    user.password = newPassword;
    user.refreshTokens = [];
    await user.save();
    
    await Device.update(
      { isActive: false, refreshTokens: [] }, 
      { where: { userId: user.id } }
    );

    logAuthEvent("PASSWORD_CHANGED", user.id, {
      email: user.email,
      ip: req.ip,
    });

    res.json({ 
      success: true, 
      message: "Password changed. Please login again." 
    });
  } catch (err) {
    logSecurityEvent("PASSWORD_CHANGE_ERROR", "error", {
      error: err.message,
      userId: req.user?.id,
      ip: req.ip,
    });

    res.status(500).json({ 
      success: false, 
      message: "Password change failed",
      errorCode: "SERVER_ERROR"
    });
  }
});

// ============================================
// @POST /api/auth/forgot-password
// ============================================
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ 
        success: false, 
        message: "Email is required",
        errorCode: "MISSING_EMAIL"
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.json({ 
        success: true, 
        message: "If the email exists, an OTP will be sent" 
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    user.resetPasswordToken = otp;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    console.log(`[DEV MODE] OTP for ${email} is: ${otp}`);

    if (process.env.EMAIL_USER && 
        process.env.EMAIL_PASSWORD && 
        process.env.EMAIL_USER !== 'your_email@gmail.com') {
      
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || "smtp.gmail.com",
        port: process.env.EMAIL_PORT || 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASSWORD,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_FROM || "noreply@yourapp.com",
        to: user.email,
        subject: "Password Reset OTP",
        html: `
          <h1>Password Reset Request</h1>
          <p>You requested a password reset. Your OTP is:</p>
          <h2 style="background: #f4f4f4; padding: 10px; display: inline-block; letter-spacing: 5px;">${otp}</h2>
          <p>This OTP will expire in 15 minutes.</p>
          <p>If you did not request this, please ignore this email.</p>
        `,
      };

      await transporter.sendMail(mailOptions);
      
      logAuthEvent("PASSWORD_RESET_OTP_SENT", user.id, {
        email,
        ip: req.ip,
      });
    } else {
      console.warn("Email configuration is not fully set! Checking logs for OTP if in dev mode.");
    }

    res.json({ 
      success: true, 
      message: "If the email exists, an OTP will be sent" 
    });
  } catch (err) {
    logSecurityEvent("FORGOT_PASSWORD_ERROR", "error", {
      error: err.message,
      email: req.body.email,
      ip: req.ip,
    });

    console.error("Forgot password error:", err);
    res.status(500).json({ 
      success: false, 
      message: "Error processing request",
      errorCode: "SERVER_ERROR"
    });
  }
});

// ============================================
// @POST /api/auth/reset-password
// ============================================
router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ 
        success: false, 
        message: "Email, OTP and new password are required",
        errorCode: "MISSING_FIELDS"
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found",
        errorCode: "USER_NOT_FOUND"
      });
    }

    if (user.resetPasswordToken !== otp) {
      logSecurityEvent("PASSWORD_RESET_INVALID_OTP", "warn", {
        userId: user.id,
        email,
        ip: req.ip,
      });
      return res.status(400).json({ 
        success: false, 
        message: "Invalid or expired OTP",
        errorCode: "INVALID_OTP"
      });
    }

    if (user.resetPasswordExpires < new Date()) {
      user.resetPasswordToken = null;
      user.resetPasswordExpires = null;
      await user.save();
      
      logSecurityEvent("PASSWORD_RESET_EXPIRED_OTP", "warn", {
        userId: user.id,
        email,
        ip: req.ip,
      });
      
      return res.status(400).json({ 
        success: false, 
        message: "OTP is expired",
        errorCode: "OTP_EXPIRED"
      });
    }

    user.password = newPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    user.refreshTokens = [];
    await user.save();
    
    await Device.update(
      { isActive: false, refreshTokens: [] }, 
      { where: { userId: user.id } }
    );

    logAuthEvent("PASSWORD_RESET_SUCCESS", user.id, {
      email,
      ip: req.ip,
    });

    res.json({ 
      success: true, 
      message: "Password has been successfully reset" 
    });
  } catch (err) {
    logSecurityEvent("PASSWORD_RESET_ERROR", "error", {
      error: err.message,
      email: req.body.email,
      ip: req.ip,
    });

    res.status(500).json({ 
      success: false, 
      message: "Password reset failed",
      errorCode: "SERVER_ERROR"
    });
  }
});

module.exports = router;