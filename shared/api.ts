/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  userType: "requester" | "runner" | "both";
  rating: number;
  totalRatings: number;
  createdAt: string;
  profileComplete: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

// Errand Types
export interface Errand {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  paymentAmount: number;
  timeEstimate: string;
  status: "posted" | "accepted" | "in-progress" | "completed";
  requesterId: string;
  runnerId?: string;
  createdAt: string;
  acceptedAt?: string;
  completedAt?: string;
  requesterRating?: number;
  runnerRating?: number;
}

export interface ErrandResponse {
  success: boolean;
  message: string;
  errand?: Errand;
  errands?: Errand[];
}

export interface CreateErrandRequest {
  title: string;
  description: string;
  category: string;
  location: string;
  paymentAmount: number;
  timeEstimate: string;
}

export interface AcceptErrandRequest {
  errandId: string;
  runnerId: string;
}

export interface CompleteErrandRequest {
  errandId: string;
  requesterRating?: number;
  runnerRating?: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: "errand_posted" | "errand_accepted" | "errand_completed" | "payment_received";
  message: string;
  errandId?: string;
  createdAt: string;
  read: boolean;
}

// Payment Types
export interface Payment {
  id: string;
  errandId: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  paymentMethod: string;
  createdAt: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  errandId: string;
  senderId: string;
  senderName: string;
  message: string;
  createdAt: string;
}

export interface ChatResponse {
  success: boolean;
  message?: string;
  messages?: ChatMessage[];
  chatMessage?: ChatMessage;
}

// Report Types
export interface UserReport {
  id: string;
  reporterId: string;
  reportedUserId: string;
  errandId?: string;
  reason: "abuse" | "fraud" | "delay" | "incomplete" | "other";
  description: string;
  status: "pending" | "reviewed" | "resolved";
  action?: "warning" | "suspension" | "ban" | "none";
  createdAt: string;
  resolvedAt?: string;
  adminNotes?: string;
}

export interface ReportResponse {
  success: boolean;
  message?: string;
  report?: UserReport;
  reports?: UserReport[];
}
