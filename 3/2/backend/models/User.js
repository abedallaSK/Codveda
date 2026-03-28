const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      set(value) {
        this.setDataValue("email", value.toLowerCase().trim());
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    role: {
      type: DataTypes.STRING,
      defaultValue: "user",
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    avatar: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    preferredLang: {
      type: DataTypes.STRING,
      defaultValue: "en",
    },
    googleId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    refreshTokens: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      defaultValue: [],
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    failedLoginAttempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    lockedUntil: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    lastLoginAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    passwordChangedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    verificationToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    verificationTokenExpires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resetPasswordExpires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    twoFactorEnabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    twoFactorSecret: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "users",
  },
);

// Hash password before saving
User.beforeSave(async (user) => {
  if (user.changed("password") && user.password) {
    const bcrypt = require("bcryptjs");
    user.password = await bcrypt.hash(user.password, 12);
    user.passwordChangedAt = new Date();
  }
});

// Compare password
User.prototype.matchPassword = async function (enteredPassword) {
  const bcrypt = require("bcryptjs");
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

// Check if locked
User.prototype.isLocked = function () {
  if (!this.lockedUntil) return false;
  return new Date() < this.lockedUntil;
};

// Increment failed attempts
User.prototype.incrementFailedAttempts = async function () {
  this.failedLoginAttempts += 1;
  const lockoutDuration =
    parseInt(process.env.LOGIN_LOCKOUT_DURATION) || 15 * 60 * 1000;
  const attemptLimit = parseInt(process.env.LOGIN_ATTEMPT_LIMIT) || 5;

  if (this.failedLoginAttempts >= attemptLimit) {
    this.lockedUntil = new Date(Date.now() + lockoutDuration);
  }
  await this.save();
};

// Reset failed attempts
User.prototype.resetFailedAttempts = async function () {
  this.failedLoginAttempts = 0;
  this.lockedUntil = null;
  this.lastLoginAt = new Date();
  await this.save();
};

module.exports = User;
