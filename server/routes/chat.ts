import { RequestHandler } from "express";
import { ChatMessage, ChatResponse } from "@shared/api";

// Mock database for chat messages
const chatMessages: Map<string, ChatMessage> = new Map();
let messageIdCounter = 1;

export const sendMessage: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { errandId, message, senderName } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ChatResponse);
    }

    if (!errandId || !message || !senderName) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as ChatResponse);
    }

    const messageId = `msg_${messageIdCounter++}`;
    const chatMessage: ChatMessage = {
      id: messageId,
      errandId,
      senderId: userId,
      senderName,
      message,
      createdAt: new Date().toISOString(),
    };

    chatMessages.set(messageId, chatMessage);

    return res.status(201).json({
      success: true,
      message: "Message sent",
      chatMessage,
    } as ChatResponse);
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ChatResponse);
  }
};

export const getErrandChat: RequestHandler = (req, res) => {
  try {
    const { errandId } = req.params;

    if (!errandId) {
      return res.status(400).json({
        success: false,
        message: "Errand ID required",
      } as ChatResponse);
    }

    const errandMessages = Array.from(chatMessages.values())
      .filter(m => m.errandId === errandId)
      .sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );

    return res.status(200).json({
      success: true,
      message: "Chat messages retrieved",
      messages: errandMessages,
    } as ChatResponse);
  } catch (error) {
    console.error("Get errand chat error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ChatResponse);
  }
};

export const deleteMessage: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { messageId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ChatResponse);
    }

    const chatMessage = chatMessages.get(messageId);

    if (!chatMessage) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      } as ChatResponse);
    }

    if (chatMessage.senderId !== userId) {
      return res.status(403).json({
        success: false,
        message: "Can only delete your own messages",
      } as ChatResponse);
    }

    chatMessages.delete(messageId);

    return res.status(200).json({
      success: true,
      message: "Message deleted",
    } as ChatResponse);
  } catch (error) {
    console.error("Delete message error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ChatResponse);
  }
};
