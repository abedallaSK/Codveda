const axios = require('axios');

async function testAuth() {
  try {
    console.log("Registering user...");
    const regRes = await axios.post('http://localhost:5000/api/auth/register', {
      name: "Test User",
      email: "testerxyz11@example.com",
      password: "password123",
      phone: "1234567890"
    }, {
      headers: {
        'x-device-id': 'dev_test_123',
        'User-Agent': 'Test Script Agent/1.0',
        'x-forwarded-for': '192.168.1.1'
      }
    });

    console.log("Register Response Status:", regRes.status);
    const { accessToken, refreshToken, deviceId } = regRes.data.data;
    console.log("Got Device ID:", deviceId);

    console.log("\nLogging in with the same user & device ID...");
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      email: "testerxyz11@example.com",
      password: "password123"
    }, {
      headers: {
        'x-device-id': deviceId,
        'User-Agent': 'Test Script Agent/1.0',
        'x-forwarded-for': '192.168.1.1'
      }
    });

    console.log("Login Response Status:", loginRes.status);

    console.log("\nFetching Devices...");
    const devicesRes = await axios.get('http://localhost:5000/api/devices', {
      headers: {
        'Authorization': `Bearer ${loginRes.data.data.accessToken}`
      }
    });

    console.log("\nDevices found:");
    devicesRes.data.data.devices.forEach(d => {
      console.log(`- Device ID: ${d.deviceId}, OS: ${d.os}, Browser: ${d.browser}, IP: ${d.ip}`);
    });

    console.log("\nTest Completed Successfully!");
  } catch (error) {
    if (error.response) {
      console.error("\nError Response from Server:");
      console.error(error.response.data);
    } else {
      console.error("\nError:", error.message);
    }
  }
}

testAuth();
