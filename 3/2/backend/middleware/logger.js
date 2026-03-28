const winston = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");
const path = require("path");

// Custom log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json(),
);

// Create logger instance
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: logFormat,
  defaultMeta: { service: "dojo-api" },
  transports: [
    // Console transport
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
    // Daily rotate file for all logs
    new DailyRotateFile({
      filename: path.join(process.env.LOG_DIR || "./logs", "app-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "14d",
    }),
    // Error logs only
    new DailyRotateFile({
      filename: path.join(process.env.LOG_DIR || "./logs", "error-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      level: "error",
      maxSize: "20m",
      maxFiles: "14d",
    }),
    // Security/Audit logs
    new DailyRotateFile({
      filename: path.join(
        process.env.LOG_DIR || "./logs",
        "security-%DATE%.log",
      ),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "30d",
    }),
  ],
});

// Create specific loggers for different purposes
const auditLogger = winston.createLogger({
  level: "info",
  format: logFormat,
  defaultMeta: { service: "audit-log" },
  transports: [
    new DailyRotateFile({
      filename: path.join(process.env.LOG_DIR || "./logs", "audit-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "90d",
    }),
  ],
});

const securityLogger = winston.createLogger({
  level: "warn",
  format: logFormat,
  defaultMeta: { service: "security-log" },
  transports: [
    new DailyRotateFile({
      filename: path.join(
        process.env.LOG_DIR || "./logs",
        "security-%DATE%.log",
      ),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "90d",
    }),
  ],
});

// Log authentication events
const logAuthEvent = (event, userId, details = {}) => {
  auditLogger.info("AUTH_EVENT", {
    event,
    userId,
    timestamp: new Date().toISOString(),
    ...details,
  });
};

// Log security events
const logSecurityEvent = (event, severity, details = {}) => {
  securityLogger.log(severity, "SECURITY_EVENT", {
    event,
    severity,
    timestamp: new Date().toISOString(),
    ...details,
  });
};

module.exports = {
  logger,
  auditLogger,
  securityLogger,
  logAuthEvent,
  logSecurityEvent,
};
