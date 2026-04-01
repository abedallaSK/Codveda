// middleware/logger.js

const winston = require("winston");
const path = require("path");
const fs = require("fs");

// ✅ Ensure logs directory exists
const logDir = process.env.LOG_DIR || "./logs";
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
  console.log(`📁 Created logs directory: ${logDir}`);
}

// ✅ Custom log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

// ✅ Console format for development
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message, service, ...meta }) => {
    let msg = `${timestamp} [${service}] ${level}: ${message}`;
    if (Object.keys(meta).length > 0) {
      msg += ` ${JSON.stringify(meta)}`;
    }
    return msg;
  })
);

// ✅ Create logger instance
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: logFormat,
  defaultMeta: { service: "dojo-api" },
  transports: [
    // Console transport (always)
    new winston.transports.Console({
      format: consoleFormat,
    }),
  ],
});

// ✅ Add file transports only if winston-daily-rotate-file is available
try {
  const DailyRotateFile = require("winston-daily-rotate-file");

  logger.add(
    new DailyRotateFile({
      filename: path.join(logDir, "app-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "14d",
      level: "info",
    })
  );

  logger.add(
    new DailyRotateFile({
      filename: path.join(logDir, "error-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      level: "error",
      maxSize: "20m",
      maxFiles: "14d",
    })
  );

  logger.add(
    new DailyRotateFile({
      filename: path.join(logDir, "security-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "30d",
      level: "warn",
    })
  );

  console.log("📝 Daily rotate file transports enabled");
} catch (err) {
  console.warn("⚠️  winston-daily-rotate-file not available, using console only");
  console.warn("   Install with: npm install winston-daily-rotate-file");
}

// ✅ Audit logger for authentication events
const auditLogger = winston.createLogger({
  level: "info",
  format: logFormat,
  defaultMeta: { service: "audit-log" },
  transports: [
    new winston.transports.Console({ format: consoleFormat }),
  ],
});

// ✅ Add file transport for audit if available
try {
  const DailyRotateFile = require("winston-daily-rotate-file");

  auditLogger.add(
    new DailyRotateFile({
      filename: path.join(logDir, "audit-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "90d",
    })
  );
} catch (err) {
  // Skip file transport
}

// ✅ Security logger for security events
const securityLogger = winston.createLogger({
  level: "warn",
  format: logFormat,
  defaultMeta: { service: "security-log" },
  transports: [
    new winston.transports.Console({ format: consoleFormat }),
  ],
});

// ✅ Add file transport for security if available
try {
  const DailyRotateFile = require("winston-daily-rotate-file");

  securityLogger.add(
    new DailyRotateFile({
      filename: path.join(logDir, "security-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "90d",
    })
  );
} catch (err) {
  // Skip file transport
}

// ============================================
// Helper Functions
// ============================================

/**
 * Log authentication events
 * @param {string} event - Event name (e.g., "USER_LOGIN", "USER_LOGOUT")
 * @param {string|number} userId - User ID
 * @param {object} details - Additional details
 */
const logAuthEvent = (event, userId, details = {}) => {
  auditLogger.info("AUTH_EVENT", {
    event,
    userId,
    timestamp: new Date().toISOString(),
    ...details,
  });
};

/**
 * Log security events
 * @param {string} event - Event name (e.g., "INVALID_TOKEN", "BRUTE_FORCE")
 * @param {string} severity - Log level (info, warn, error)
 * @param {object} details - Additional details
 */
const logSecurityEvent = (event, severity = "warn", details = {}) => {
  securityLogger.log(severity, "SECURITY_EVENT", {
    event,
    severity,
    timestamp: new Date().toISOString(),
    ...details,
  });
};

/**
 * Log general errors
 * @param {Error} error - Error object
 * @param {object} context - Additional context
 */
const logError = (error, context = {}) => {
  logger.error("ERROR", {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    ...context,
  });
};

// ============================================
// Export
// ============================================
module.exports = {
  logger,
  auditLogger,
  securityLogger,
  logAuthEvent,
  logSecurityEvent,
  logError,
};