const express = require("express");
const router = express.Router();
const Activity = require("../models/Activity");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");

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

// @GET /api/activities
router.get("/", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const {
      type,
      sortBy = "createdAt",
      search,
      limit = 50,
      offset = 0,
    } = req.query;

    const where = { userId };

    if (type && type !== "all") {
      where.type = type;
    }

    if (search) {
      where.message = { [Op.iLike]: `%${search}%` };
    }

    const order =
      sortBy === "stars" ? [["stars", "DESC"]] : [["createdAt", "DESC"]];

    const activities = await Activity.findAll({
      where,
      order,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    const total = await Activity.count({ where });

    res.json({
      success: true,
      data: {
        activities,
        pagination: {
          total,
          limit: parseInt(limit),
          offset: parseInt(offset),
          hasMore: parseInt(offset) + parseInt(limit) < total,
        },
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @POST /api/activities
router.post("/", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { type, message, metadata } = req.body;

    const activity = await Activity.create({
      type: type || "info",
      message,
      userId,
      metadata,
    });

    res.status(201).json({
      success: true,
      data: { activity },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @POST /api/activities/:id/star
router.post("/:id/star", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const activity = await Activity.findOne({
      where: { id: req.params.id, userId },
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    activity.isStarred = !activity.isStarred;
    activity.stars = activity.isStarred
      ? activity.stars + 1
      : Math.max(0, activity.stars - 1);
    await activity.save();

    res.json({
      success: true,
      data: { activity },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @POST /api/activities/:id/comments
router.post("/:id/comments", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot be empty",
      });
    }

    const activity = await Activity.findOne({
      where: { id: req.params.id, userId },
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    const user = await User.findByPk(userId);

    const newComment = {
      id: Date.now().toString(),
      author: user?.name || "Anonymous",
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };

    activity.comments = [...(activity.comments || []), newComment];
    await activity.save();

    res.json({
      success: true,
      data: { comment: newComment },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// @DELETE /api/activities/:id
router.delete("/:id", async (req, res) => {
  try {
    const userId = await getUserFromToken(req);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const activity = await Activity.findOne({
      where: { id: req.params.id, userId },
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    await activity.destroy();

    res.json({
      success: true,
      message: "Activity deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;
