const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Device = sequelize.define(
  "Device",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    deviceId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    deviceName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    browser: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    browserVersion: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    os: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    osVersion: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deviceType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ip: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ipHash: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    lastActiveAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    firstLoginAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isTrusted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    refreshTokens: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      defaultValue: [],
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    fingerprint: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "devices",
  },
);

// Add refresh token
Device.prototype.addRefreshToken = async function (token) {
  const maxTokens = 5;
  const tokens = this.refreshTokens || [];
  const filtered = tokens.filter((t) => t !== token);
  this.refreshTokens = [...filtered, token].slice(-maxTokens);
  this.lastActiveAt = new Date();
  await this.save();
};

// Remove refresh token
Device.prototype.removeRefreshToken = async function (token) {
  this.refreshTokens = (this.refreshTokens || []).filter((t) => t !== token);
  await this.save();
};

// Remove all tokens
Device.prototype.removeAllTokens = async function () {
  this.refreshTokens = [];
  this.isActive = false;
  await this.save();
};

module.exports = Device;
