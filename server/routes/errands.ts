import { RequestHandler } from "express";
import {
  Errand,
  ErrandResponse,
  CreateErrandRequest,
  AcceptErrandRequest,
  CompleteErrandRequest,
} from "@shared/api";

// Mock database for demo purposes
const errands: Map<string, Errand> = new Map();
let errandIdCounter = 1;

// Seed with mock data
const seedMockData = () => {
  const mockErrands: Errand[] = [
    {
      id: "errand_1",
      title: "Grocery Shopping",
      description: "Buy groceries from Whole Foods. List will be provided.",
      location: "San Francisco, CA",
      category: "Shopping",
      paymentAmount: 35,
      timeEstimate: "1-2 hours",
      status: "posted",
      requesterId: "user_1",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "errand_2",
      title: "Package Delivery",
      description: "Deliver 3 packages to different addresses in downtown.",
      location: "Downtown, San Francisco",
      category: "Delivery",
      paymentAmount: 50,
      timeEstimate: "2-3 hours",
      status: "posted",
      requesterId: "user_2",
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    },
  ];

  mockErrands.forEach(errand => {
    errands.set(errand.id, errand);
    errandIdCounter = Math.max(errandIdCounter, parseInt(errand.id.split("_")[1]) + 1);
  });
};

// Initialize with mock data
seedMockData();

export const createErrand: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { title, description, category, location, paymentAmount, timeEstimate } = req.body as CreateErrandRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ErrandResponse);
    }

    if (!title || !description || !location || !paymentAmount) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as ErrandResponse);
    }

    const errandId = `errand_${errandIdCounter++}`;
    const newErrand: Errand = {
      id: errandId,
      title,
      description,
      category,
      location,
      paymentAmount,
      timeEstimate,
      status: "posted",
      requesterId: userId,
      createdAt: new Date().toISOString(),
    };

    errands.set(errandId, newErrand);

    return res.status(201).json({
      success: true,
      message: "Errand created successfully",
      errand: newErrand,
    } as ErrandResponse);
  } catch (error) {
    console.error("Create errand error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const listErrands: RequestHandler = (req, res) => {
  try {
    const { status, category, location } = req.query;

    let filteredErrands = Array.from(errands.values());

    if (status) {
      filteredErrands = filteredErrands.filter(e => e.status === status);
    }

    if (category) {
      filteredErrands = filteredErrands.filter(e => e.category === category);
    }

    if (location) {
      filteredErrands = filteredErrands.filter(e =>
        e.location.toLowerCase().includes((location as string).toLowerCase())
      );
    }

    return res.status(200).json({
      success: true,
      message: "Errands retrieved",
      errands: filteredErrands.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    } as ErrandResponse);
  } catch (error) {
    console.error("List errands error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const getErrand: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;

    const errand = errands.get(id);

    if (!errand) {
      return res.status(404).json({
        success: false,
        message: "Errand not found",
      } as ErrandResponse);
    }

    return res.status(200).json({
      success: true,
      message: "Errand retrieved",
      errand,
    } as ErrandResponse);
  } catch (error) {
    console.error("Get errand error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const acceptErrand: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { errandId } = req.body as AcceptErrandRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ErrandResponse);
    }

    const errand = errands.get(errandId);

    if (!errand) {
      return res.status(404).json({
        success: false,
        message: "Errand not found",
      } as ErrandResponse);
    }

    if (errand.status !== "posted") {
      return res.status(400).json({
        success: false,
        message: "Errand cannot be accepted in its current status",
      } as ErrandResponse);
    }

    errand.status = "accepted";
    errand.runnerId = userId;
    errand.acceptedAt = new Date().toISOString();

    errands.set(errandId, errand);

    return res.status(200).json({
      success: true,
      message: "Errand accepted successfully",
      errand,
    } as ErrandResponse);
  } catch (error) {
    console.error("Accept errand error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const startErrand: RequestHandler = (req, res) => {
  try {
    const { errandId } = req.body;

    const errand = errands.get(errandId);

    if (!errand) {
      return res.status(404).json({
        success: false,
        message: "Errand not found",
      } as ErrandResponse);
    }

    if (errand.status !== "accepted") {
      return res.status(400).json({
        success: false,
        message: "Only accepted errands can be started",
      } as ErrandResponse);
    }

    errand.status = "in-progress";
    errands.set(errandId, errand);

    return res.status(200).json({
      success: true,
      message: "Errand started",
      errand,
    } as ErrandResponse);
  } catch (error) {
    console.error("Start errand error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const completeErrand: RequestHandler = (req, res) => {
  try {
    const { errandId, requesterRating, runnerRating } = req.body as CompleteErrandRequest;

    const errand = errands.get(errandId);

    if (!errand) {
      return res.status(404).json({
        success: false,
        message: "Errand not found",
      } as ErrandResponse);
    }

    if (errand.status !== "in-progress") {
      return res.status(400).json({
        success: false,
        message: "Only in-progress errands can be completed",
      } as ErrandResponse);
    }

    errand.status = "completed";
    errand.completedAt = new Date().toISOString();
    if (requesterRating !== undefined) errand.requesterRating = requesterRating;
    if (runnerRating !== undefined) errand.runnerRating = runnerRating;

    errands.set(errandId, errand);

    return res.status(200).json({
      success: true,
      message: "Errand completed",
      errand,
    } as ErrandResponse);
  } catch (error) {
    console.error("Complete errand error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};

export const getUserErrands: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { role } = req.query; // "requester" or "runner"

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ErrandResponse);
    }

    let filtered = Array.from(errands.values());

    if (role === "requester") {
      filtered = filtered.filter(e => e.requesterId === userId);
    } else if (role === "runner") {
      filtered = filtered.filter(e => e.runnerId === userId);
    } else {
      filtered = filtered.filter(e => e.requesterId === userId || e.runnerId === userId);
    }

    return res.status(200).json({
      success: true,
      message: "User errands retrieved",
      errands: filtered.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    } as ErrandResponse);
  } catch (error) {
    console.error("Get user errands error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ErrandResponse);
  }
};
