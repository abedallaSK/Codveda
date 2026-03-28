require("dotenv").config();
const { connectDB } = require("./config/db");
const User = require("./models/User");
const Activity = require("./models/Activity");
const Device = require("./models/Device");
const SecurityLog = require("./models/SecurityLog");

const seed = async () => {
  await connectDB();

  console.log("🌱 Starting database seeding...\n");

  // Check if demo user exists
  let user = await User.findOne({ where: { email: "demo@example.com" } });

  if (!user) {
    user = await User.create({
      name: "Demo User",
      email: "demo@example.com",
      password: "password123",
      role: "user",
      isVerified: true,
      isActive: true,
      preferredLang: "en",
    });
    console.log("✅ Demo user created: demo@example.com / password123\n");
  } else {
    console.log("ℹ️  Demo user already exists\n");
  }

  // Create sample activities
  const activities = [
    {
      type: "info",
      message: "System initialization complete.",
      userId: user.id,
      stars: 0,
    },
    {
      type: "warning",
      message: "Unauthorized access attempt detected from IP 192.168.1.45",
      userId: user.id,
      stars: 5,
      isStarred: true,
    },
    {
      type: "success",
      message: "Database backup successfully uploaded to secure vault.",
      userId: user.id,
      stars: 3,
    },
    {
      type: "info",
      message: 'New node "Agent_Alpha" joined the network.',
      userId: user.id,
      stars: 1,
    },
    {
      type: "warning",
      message: "Latency spike detected in Segment-7.",
      userId: user.id,
      stars: 2,
    },
    {
      type: "success",
      message: "Security patch applied successfully.",
      userId: user.id,
      stars: 4,
    },
    {
      type: "error",
      message: "Connection timeout to external API.",
      userId: user.id,
      stars: 0,
    },
    {
      type: "info",
      message: "User preferences updated.",
      userId: user.id,
      stars: 0,
    },
  ];

  for (const activity of activities) {
    await Activity.findOrCreate({
      where: { message: activity.message, userId: user.id },
      defaults: activity,
    });
  }

  console.log(
    `✅ Database seeded with ${activities.length} sample activities\n`,
  );

  // Create sample security log
  await SecurityLog.create({
    userId: user.id,
    eventType: "LOGIN_SUCCESS",
    severity: "low",
    ipAddress: "127.0.0.1",
    userAgent: "Mozilla/5.0",
    details: { method: "seed" },
    isSuccess: true,
  });

  console.log("✅ Sample security log created\n");
  console.log("🎉 Database seeding completed successfully!\n");

  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seeding error:", err);
  process.exit(1);
});
