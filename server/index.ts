import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import * as authRoutes from "./routes/auth";
import * as errandRoutes from "./routes/errands";
import * as notificationRoutes from "./routes/notifications";
import * as ratingRoutes from "./routes/ratings";
import * as chatRoutes from "./routes/chat";
import * as reportRoutes from "./routes/reports";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes
  app.post("/api/auth/register", authRoutes.register);
  app.post("/api/auth/login", authRoutes.login);
  app.get("/api/auth/profile", authRoutes.getProfile);
  app.put("/api/auth/profile", authRoutes.updateProfile);

  // Errand routes
  app.post("/api/errands", errandRoutes.createErrand);
  app.get("/api/errands", errandRoutes.listErrands);
  app.get("/api/errands/:id", errandRoutes.getErrand);
  app.post("/api/errands/:id/accept", errandRoutes.acceptErrand);
  app.post("/api/errands/:id/start", errandRoutes.startErrand);
  app.post("/api/errands/:id/complete", errandRoutes.completeErrand);
  app.get("/api/user/errands", errandRoutes.getUserErrands);

  // Notification routes
  app.get("/api/notifications", notificationRoutes.getNotifications);
  app.post("/api/notifications/:id/read", notificationRoutes.markAsRead);

  // Rating routes
  app.post("/api/ratings", ratingRoutes.createRating);
  app.get("/api/users/:userId/ratings", ratingRoutes.getUserRatings);
  app.get("/api/errands/:errandId/ratings", ratingRoutes.getErrandRatings);

  // Chat routes
  app.post("/api/chat/send", chatRoutes.sendMessage);
  app.get("/api/chat/errand/:errandId", chatRoutes.getErrandChat);
  app.delete("/api/chat/message/:messageId", chatRoutes.deleteMessage);

  // Report routes
  app.post("/api/reports", reportRoutes.createReport);
  app.get("/api/user/reports", reportRoutes.getUserReports);
  app.get("/api/admin/reports", reportRoutes.getAdminReports);
  app.post("/api/admin/reports/:reportId/resolve", reportRoutes.resolveReport);

  return app;
}
