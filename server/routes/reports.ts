import { RequestHandler } from "express";
import { UserReport, ReportResponse } from "@shared/api";

// Mock database for user reports
const userReports: Map<string, UserReport> = new Map();
let reportIdCounter = 1;

export const createReport: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { reportedUserId, errandId, reason, description } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ReportResponse);
    }

    if (!reportedUserId || !reason || !description) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as ReportResponse);
    }

    if (userId === reportedUserId) {
      return res.status(400).json({
        success: false,
        message: "Cannot report yourself",
      } as ReportResponse);
    }

    const reportId = `report_${reportIdCounter++}`;
    const newReport: UserReport = {
      id: reportId,
      reporterId: userId,
      reportedUserId,
      errandId,
      reason,
      description,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    userReports.set(reportId, newReport);

    return res.status(201).json({
      success: true,
      message: "Report submitted successfully",
      report: newReport,
    } as ReportResponse);
  } catch (error) {
    console.error("Create report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ReportResponse);
  }
};

export const getUserReports: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ReportResponse);
    }

    // Get reports made by this user
    const reportsAboutMe = Array.from(userReports.values()).filter(
      r => r.reportedUserId === userId
    );

    return res.status(200).json({
      success: true,
      message: "Reports retrieved",
      reports: reportsAboutMe,
    } as ReportResponse);
  } catch (error) {
    console.error("Get user reports error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ReportResponse);
  }
};

export const getAdminReports: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { status } = req.query;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ReportResponse);
    }

    // In a real app, you'd check if the user is an admin
    // For now, we'll just return all reports

    let allReports = Array.from(userReports.values());

    if (status) {
      allReports = allReports.filter(r => r.status === status);
    }

    return res.status(200).json({
      success: true,
      message: "Admin reports retrieved",
      reports: allReports.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    } as ReportResponse);
  } catch (error) {
    console.error("Get admin reports error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ReportResponse);
  }
};

export const resolveReport: RequestHandler = (req, res) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    const { reportId } = req.params;
    const { action, adminNotes } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as ReportResponse);
    }

    const report = userReports.get(reportId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      } as ReportResponse);
    }

    report.status = "resolved";
    report.action = action;
    report.adminNotes = adminNotes;
    report.resolvedAt = new Date().toISOString();

    userReports.set(reportId, report);

    return res.status(200).json({
      success: true,
      message: "Report resolved",
      report,
    } as ReportResponse);
  } catch (error) {
    console.error("Resolve report error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    } as ReportResponse);
  }
};
