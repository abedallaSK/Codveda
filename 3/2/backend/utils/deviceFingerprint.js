const useragent = require("useragent");
const geoip = require("geoip-lite");
const crypto = require("crypto");

// Parse user agent string
const parseUserAgent = (uaString) => {
  const agent = useragent.parse(uaString);
  return {
    browser: agent.toAgent(),
    browserName: agent.family,
    browserVersion: agent.major,
    os: agent.os.toString(),
    osName: agent.os.family,
    osVersion: agent.os.major,
    device: agent.device.toString(),
    deviceType: agent.device.family,
  };
};

// Get location from IP
const getLocationFromIP = (ip) => {
  // Remove IPv6 prefix if present
  const cleanIP = ip.replace("::ffff:", "");
  const geo = geoip.lookup(cleanIP);

  if (geo) {
    return {
      country: geo.country,
      region: geo.region,
      city: geo.city,
      lat: geo.ll[0],
      lon: geo.ll[1],
      timezone: geo.timezone,
    };
  }

  return {
    country: "Unknown",
    region: "Unknown",
    city: "Unknown",
  };
};

// Create comprehensive device info
const getDeviceInfo = (req) => {
  const userAgent = req.get("User-Agent") || "";
  const ip = req.ip || req.connection.remoteAddress || "unknown";

  const deviceInfo = {
    ...parseUserAgent(userAgent),
    ...getLocationFromIP(ip),
    ip,
    ipHash: crypto
      .createHash("sha256")
      .update(ip)
      .digest("hex")
      .substring(0, 16),
  };

  return deviceInfo;
};

// Generate unique device ID
const generateDeviceId = (userId, deviceInfo) => {
  const fingerprint = JSON.stringify({
    userId,
    browser: deviceInfo.browser,
    os: deviceInfo.os,
    device: deviceInfo.device,
  });

  return crypto.createHash("sha256").update(fingerprint).digest("hex");
};

// Check if device is suspicious
const isSuspiciousDevice = (deviceInfo, previousDevices = []) => {
  // Check for significant location change
  const currentLocation = `${deviceInfo.country}-${deviceInfo.region}`;
  const previousLocations = previousDevices.map(
    (d) => `${d.country}-${d.region}`,
  );

  // Flag if device is from new country
  const isNewCountry = !previousLocations.some((loc) =>
    loc.startsWith(deviceInfo.country),
  );

  // Check for suspicious user agents
  const suspiciousPatterns = [/bot/i, /crawler/i, /spider/i, /scraper/i];

  const isBot = suspiciousPatterns.some((pattern) =>
    pattern.test(deviceInfo.userAgent || ""),
  );

  return {
    isSuspicious: isNewCountry || isBot,
    reasons: [
      isNewCountry && "New country detected",
      isBot && "Suspicious user agent",
    ].filter(Boolean),
  };
};

module.exports = {
  parseUserAgent,
  getLocationFromIP,
  getDeviceInfo,
  generateDeviceId,
  isSuspiciousDevice,
};
