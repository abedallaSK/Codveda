const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const crypto = require("crypto");

// Generate access token (short-lived)
const generateAccessToken = (userId) => {
  return jwt.sign(
    {
      id: userId,
      type: "access",
      jti: uuidv4(), // Unique token ID
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRE || "15m",
      issuer: "dojo-api",
      audience: "dojo-client",
    },
  );
};

// Generate refresh token (long-lived)
const generateRefreshToken = (userId, deviceId) => {
  const tokenId = uuidv4();

  return {
    token: jwt.sign(
      {
        id: userId,
        deviceId,
        type: "refresh",
        jti: tokenId,
      },
      process.env.REFRESH_TOKEN_SECRET,
      {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRE || "7d",
        issuer: "dojo-api",
        audience: "dojo-client",
      },
    ),
    tokenId,
  };
};

// Verify and decode token
const verifyToken = (token, secret) => {
  try {
    return {
      valid: true,
      decoded: jwt.verify(token, secret),
    };
  } catch (error) {
    return {
      valid: false,
      error: error.message,
      name: error.name,
    };
  }
};

// Generate token pair
const generateTokenPair = (userId, deviceId) => {
  const accessToken = generateAccessToken(userId);
  const refreshTokenData = generateRefreshToken(userId, deviceId);

  return {
    accessToken,
    refreshToken: refreshTokenData.token,
    refreshTokenId: refreshTokenData.tokenId,
    expiresIn: parseInt(process.env.ACCESS_TOKEN_EXPIRE) || 900,
  };
};

// Create device fingerprint hash
const createDeviceFingerprint = (userAgent, ip, additionalData = {}) => {
  const fingerprint = JSON.stringify({
    userAgent,
    ip,
    ...additionalData,
    timestamp: Date.now(),
  });

  return crypto.createHash("sha256").update(fingerprint).digest("hex");
};

// Token blacklist check (for logout)
const isTokenBlacklisted = async (tokenId, blacklistModel) => {
  const blacklisted = await blacklistModel.findOne({
    where: { tokenId },
  });
  return !!blacklisted;
};

// Add token to blacklist
const blacklistToken = async (tokenId, expiresAt, blacklistModel) => {
  await blacklistModel.create({
    tokenId,
    expiresAt,
  });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  generateTokenPair,
  verifyToken,
  createDeviceFingerprint,
  isTokenBlacklisted,
  blacklistToken,
};
