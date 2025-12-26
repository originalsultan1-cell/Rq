import { RequestHandler } from "express";
import { AuthResponse, User } from "@shared/api";

// Mock database for demo purposes
const users: Map<string, User> = new Map();
let userIdCounter = 1;

export const register: RequestHandler = (req, res) => {
  try {
    const { name, email, password, userType } = req.body;

    if (!name || !email || !password || !userType) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as AuthResponse);
    }

    // Check if user already exists
    const existingUser = Array.from(users.values()).find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      } as AuthResponse);
    }

    const userId = `user_${userIdCounter++}`;
    const newUser: User = {
      id: userId,
      name,
      email,
      userType,
      rating: 5.0,
      totalRatings: 0,
      createdAt: new Date().toISOString(),
      profileComplete: false,
    };

    users.set(userId, newUser);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser,
      token: `token_${userId}`,
    } as AuthResponse);
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const login: RequestHandler = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      } as AuthResponse);
    }

    // Find user by email
    const user = Array.from(users.values()).find(u => u.email === email);
    
    if (!user) {
      // For demo purposes, create a new user
      const userId = `user_${userIdCounter++}`;
      const newUser: User = {
        id: userId,
        name: email.split("@")[0],
        email,
        userType: "both",
        rating: 5.0,
        totalRatings: 0,
        createdAt: new Date().toISOString(),
        profileComplete: false,
      };

      users.set(userId, newUser);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: newUser,
        token: `token_${userId}`,
      } as AuthResponse);
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
      token: `token_${user.id}`,
    } as AuthResponse);
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const getProfile: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as AuthResponse);
    }

    const user = users.get(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      } as AuthResponse);
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved",
      user,
    } as AuthResponse);
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const updateProfile: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { name, userType, profileComplete } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as AuthResponse);
    }

    const user = users.get(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      } as AuthResponse);
    }

    // Update user fields
    if (name) user.name = name;
    if (userType) user.userType = userType;
    if (profileComplete !== undefined) user.profileComplete = profileComplete;

    users.set(userId, user);

    return res.status(200).json({
      success: true,
      message: "Profile updated",
      user,
    } as AuthResponse);
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};
