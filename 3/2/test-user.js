const axios = require('axios');

async function ensureTestUser() {
  try {
    console.log("Registering test@gmail.com with password '123456'...");
    const regRes = await axios.post('http://localhost:5000/api/auth/register', {
      name: "Example Test User",
      email: "test@gmail.com",
      password: "123456",
      phone: "0000000000"
    }, {
      headers: {
        'x-device-id': 'dev_test_123',
        'User-Agent': 'Test Script Agent/1.0',
        'x-forwarded-for': '127.0.0.1'
      }
    });

    console.log("Success! Status:", regRes.status);
    console.log("Test account created successfully.");

  } catch (error) {
    if (error.response) {
      if (error.response.data.message === "User already exists") {
          console.log("Test user 'test@gmail.com' already exists! The login test will work.");
      } else {
          console.error("Error Response from Server:", error.response.data);
      }
    } else {
      console.error("Error:", error.message);
    }
  }
}

ensureTestUser();
