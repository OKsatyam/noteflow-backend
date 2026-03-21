import dotenv from "dotenv";
import cron from "node-cron";
import app from "./app";
import connectDB from "./config/db";
import { cleanupTrash } from "./utils/cleanupTrash";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Runs every day at midnight
  cron.schedule("0 0 * * *", async () => {
    console.log("[Cron] Running scheduled trash cleanup...");
    await cleanupTrash();
  });

  console.log("[Cron] Trash cleanup scheduled for midnight daily");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();