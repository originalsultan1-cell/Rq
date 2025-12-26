import { RequestHandler } from "express";

interface Rating {
  id: string;
  fromUserId: string;
  toUserId: string;
  errandId: string;
  rating: number;
  review: string;
  createdAt: string;
}

// Mock database for ratings
const ratings: Map<string, Rating> = new Map();
let ratingIdCounter = 1;

export const createRating: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { toUserId, errandId, rating, review } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!toUserId || !errandId || typeof rating !== "number" || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Invalid rating data",
      });
    }

    const ratingId = `rating_${ratingIdCounter++}`;
    const newRating: Rating = {
      id: ratingId,
      fromUserId: userId,
      toUserId,
      errandId,
      rating,
      review: review || "",
      createdAt: new Date().toISOString(),
    };

    ratings.set(ratingId, newRating);

    return res.status(201).json({
      success: true,
      message: "Rating created successfully",
      rating: newRating,
    });
  } catch (error) {
    console.error("Create rating error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getUserRatings: RequestHandler = (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID required",
      });
    }

    const userRatings = Array.from(ratings.values()).filter(
      r => r.toUserId === userId
    );

    const totalRatings = userRatings.length;
    const averageRating =
      totalRatings > 0
        ? userRatings.reduce((sum, r) => sum + r.rating, 0) / totalRatings
        : 5.0;

    return res.status(200).json({
      success: true,
      averageRating: Math.round(averageRating * 10) / 10,
      totalRatings,
      ratings: userRatings,
    });
  } catch (error) {
    console.error("Get user ratings error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getErrandRatings: RequestHandler = (req, res) => {
  try {
    const { errandId } = req.params;

    if (!errandId) {
      return res.status(400).json({
        success: false,
        message: "Errand ID required",
      });
    }

    const errandRatings = Array.from(ratings.values()).filter(
      r => r.errandId === errandId
    );

    return res.status(200).json({
      success: true,
      ratings: errandRatings,
    });
  } catch (error) {
    console.error("Get errand ratings error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
