const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Activity = sequelize.define(
  "Activity",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    type: {
      type: DataTypes.STRING,
      defaultValue: "info",
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    stars: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    isStarred: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    comments: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    deviceId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "activities",
  },
);

// Add comment
Activity.prototype.addComment = async function (author, text) {
  if (!text?.trim()) throw new Error("Comment cannot be empty");

  const newComment = {
    id: Date.now().toString(),
    author,
    text: text.trim(),
    timestamp: new Date().toISOString(),
  };

  this.comments = [...(this.comments || []), newComment];
  await this.save();
  return newComment;
};

// Toggle star
Activity.prototype.toggleStar = async function () {
  this.isStarred = !this.isStarred;
  this.stars = this.isStarred ? this.stars + 1 : Math.max(0, this.stars - 1);
  await this.save();
  return this;
};

module.exports = Activity;
