const UAParser = require("ua-parser-js");
const crypto = require("crypto");

const getDeviceInfo = (req) => {
  const userAgentStr = req.headers["user-agent"] || "";
  const parser = new UAParser(userAgentStr);
  const result = parser.getResult();

  // Extract IP
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || req.ip || "";
  
  const ipHash = ip ? crypto.createHash("sha256").update(ip).digest("hex") : "";

  return {
    browser: result.browser.name,
    browserVersion: result.browser.version,
    os: result.os.name,
    osVersion: result.os.version,
    deviceType: result.device.type || "desktop",
    ip,
    ipHash,
    userAgent: userAgentStr,
    deviceName: `${result.os.name || 'Unknown'} - ${result.browser.name || 'Unknown'}`,
  };
};

module.exports = { getDeviceInfo };
