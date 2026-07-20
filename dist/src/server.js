import { Server } from "http";
import mongoose from "mongoose";
import app from "./app.js";
import { envVarse } from "./app/config/env.js";
import { connectRedis } from "./app/config/redis.config.js";
let server;
const startserver = async () => {
    try {
        await mongoose.connect(envVarse.DB_URL);
        console.log("🚀 Connected to DATABASE successfully");
        server = app.listen(envVarse.PORT, () => {
            console.log(`📡 Server is listening to port ${envVarse.PORT}`);
        });
    }
    catch (error) {
        console.error("❌ Database connection error:", error);
        process.exit(1); // ডাটাবেজ কানেক্ট না হলে প্রসেস বন্ধ করে দেওয়া ভালো
    }
};
// আইআইএফই (IIFE) এর মাধ্যমে সিকোয়েন্সিয়ালি স্টার্ট করা
(async () => {
    try {
        await connectRedis();
        await startserver();
    }
    catch (error) {
        console.error("❌ Server initialization failed:", error);
        process.exit(1);
    }
})();
// ১. Unhandled Rejection হ্যান্ডলার
process.on("unhandledRejection", (err) => {
    console.error("🚨 Unhandled Rejection Detected... Server shutting down", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    else {
        process.exit(1);
    }
});
// ২. Uncaught Exception হ্যান্ডলার
process.on("uncaughtException", (err) => {
    console.error("🚨 Uncaught Exception Detected... Server shutting down", err);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    else {
        process.exit(1);
    }
});
// ৩. SIGTERM হ্যান্ডলার (Graceful Shutdown)
process.on("SIGTERM", () => {
    console.log("👋 SIGTERM Signal Detected... Server shutting down gracefully");
    if (server) {
        server.close(() => {
            process.exit(0); // স্বাভাবিক বন্ধের জন্য ০
        });
    }
    else {
        process.exit(0);
    }
});
//# sourceMappingURL=server.js.map