const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const slowDown = require("express-slow-down");
const hpp = require("hpp");
const xss = require("xss-clean");
const mongoSanitize = require("express-mongo-sanitize");
const { securityLogger } = require("./logger");

// Helmet configuration for HTTP security headers
const helmetConfig = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.example.com"],
      fontSrc: ["'self'", "https:", "data:"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: true,
  crossOriginOpenerPolicy: true,
  crossOriginResourcePolicy: { policy: "same-site" },
  dnsPrefetchControl: { allow: false },
  frameguard: { action: "deny" },
  hidePoweredBy: true,
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  ieNoOpen: true,
  noSniff: true,
  originAgentCluster: true,
  permittedCrossDomainPolicies: { permittedPolicies: "none" },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  xssFilter: true,
});

// Rate limiter for general API requests
const generalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    securityLogger.warn("RATE_LIMIT_EXCEEDED", {
      ip: req.ip,
      path: req.path,
      userAgent: req.get("User-Agent"),
    });
    res.status(429).json({
      success: false,
      message: "Too many requests, please try again later.",
    });
  },
});

// Stricter rate limiter for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    success: false,
    message: "Too many authentication attempts, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  handler: (req, res) => {
    securityLogger.warn("AUTH_RATE_LIMIT_EXCEEDED", {
      ip: req.ip,
      path: req.path,
      userAgent: req.get("User-Agent"),
    });
    res.status(429).json({
      success: false,
      message: "Too many authentication attempts, please try again later.",
    });
  },
});

// Login attempt limiter (stricter)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: parseInt(process.env.LOGIN_ATTEMPT_LIMIT) || 5,
  message: {
    success: false,
    message: "Too many login attempts, please try again in 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    securityLogger.error("LOGIN_BRUTE_FORCE_ATTEMPT", {
      ip: req.ip,
      email: req.body?.email,
      userAgent: req.get("User-Agent"),
    });
    res.status(429).json({
      success: false,
      message: "Too many login attempts, please try again in 15 minutes.",
    });
  },
});

// Speed limiter for brute force protection
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 50,
  delayMs: (hits) => hits * 100,
  maxDelayMs: 60 * 1000,
});

// HTTP Parameter Pollution protection
const hppMiddleware = hpp({
  whitelist: ["sort", "order", "fields"],
});

// Security middleware collection
const securityMiddleware = [
  helmetConfig,
  generalLimiter,
  speedLimiter,
  hppMiddleware,
  xss(),
  mongoSanitize(),
];

module.exports = {
  securityMiddleware,
  authLimiter,
  loginLimiter,
  generalLimiter,
  helmetConfig,
};
