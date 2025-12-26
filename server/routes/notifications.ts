import { RequestHandler } from "express";
import { Notification } from "@shared/api";

// Mock database for notifications
const notifications: Map<string, Notification> = new Map();
let notificationIdCounter = 1;

export const getNotifications: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { unreadOnly } = req.query;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    let userNotifications = Array.from(notifications.values()).filter(
      n => n.userId === userId
    );

    if (unreadOnly === "true") {
      userNotifications = userNotifications.filter(n => !n.read);
    }

    return res.status(200).json({
      success: true,
      notifications: userNotifications.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    });
  } catch (error) {
    console.error("Get notifications error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const markAsRead: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { notificationId } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const notification = notifications.get(notificationId);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found",
      });
    }

    if (notification.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Forbidden",
      });
    }

    notification.read = true;
    notifications.set(notificationId, notification);

    return res.status(200).json({
      success: true,
      message: "Notification marked as read",
    });
  } catch (error) {
    console.error("Mark as read error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const createNotification = (
  userId: string,
  type: Notification["type"],
  message: string,
  errandId?: string
): Notification => {
  const id = `notif_${notificationIdCounter++}`;
  const notification: Notification = {
    id,
    userId,
    type,
    message,
    errandId,
    createdAt: new Date().toISOString(),
    read: false,
  };

  notifications.set(id, notification);
  return notification;
};
