import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { UserReport } from "@shared/api";
import {
  AlertCircle,
  Home,
  Shield,
  CheckCircle2,
  Clock,
  Ban,
  AlertTriangle,
} from "lucide-react";

interface AdminReport extends UserReport {
  reporterName?: string;
  reportedUserName?: string;
}

const MOCK_REPORTS: AdminReport[] = [
  {
    id: "report_1",
    reporterId: "user_2",
    reportedUserId: "user_1",
    reporterName: "Jane Doe",
    reportedUserName: "John Smith",
    errandId: "errand_1",
    reason: "fraud",
    description:
      "User took payment but did not complete the grocery shopping task. We agreed on $35 but they disappeared after 2 hours.",
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "report_2",
    reporterId: "user_3",
    reportedUserId: "user_4",
    reporterName: "Mike Johnson",
    reportedUserName: "Sarah Wilson",
    errandId: "errand_2",
    reason: "abuse",
    description:
      "Received rude and threatening messages during task coordination. Used inappropriate language.",
    status: "pending",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "report_3",
    reporterId: "user_5",
    reportedUserId: "user_6",
    reporterName: "Alice Brown",
    reportedUserName: "Bob Johnson",
    errandId: "errand_3",
    reason: "delay",
    description: "Task was scheduled for 3 PM but runner arrived at 6 PM without notification.",
    status: "reviewed",
    action: "warning",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    adminNotes: "Warning issued to user. First offense.",
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [reports, setReports] = useState<AdminReport[]>(MOCK_REPORTS);
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "reviewed">("pending");
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/signin");
      return;
    }
    setIsAuthenticated(true);
  }, [navigate]);

  const filteredReports = reports.filter(r => {
    if (filterStatus === "all") return true;
    return r.status === filterStatus;
  });

  const handleResolveReport = async (
    reportId: string,
    action: "warning" | "suspension" | "ban" | "none"
  ) => {
    setActionLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedReports = reports.map(r => {
        if (r.id === reportId) {
          return {
            ...r,
            status: "reviewed" as const,
            action,
            resolvedAt: new Date().toISOString(),
          };
        }
        return r;
      });

      setReports(updatedReports);
      setSelectedReport(null);
    } catch (error) {
      console.error("Error resolving report:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const getReasonBadgeColor = (reason: string) => {
    switch (reason) {
      case "fraud":
        return "bg-red-100 text-red-800 border-red-200";
      case "abuse":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "delay":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "incomplete":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "reviewed":
        return "bg-green-100 text-green-800 border-green-200";
      case "resolved":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen py-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
                <Shield className="h-8 w-8 text-destructive" />
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage user reports and maintain platform safety
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="gap-2"
            >
              <Home className="h-4 w-4" />
              Home
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Pending Reports
                </span>
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <p className="text-3xl font-bold">
                {reports.filter(r => r.status === "pending").length}
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Reviewed Reports
                </span>
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold">
                {reports.filter(r => r.status === "reviewed").length}
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Active Suspensions
                </span>
                <Ban className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold">
                {reports.filter(r => r.action === "ban").length}
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6 flex gap-2">
            {["all", "pending", "reviewed"].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status as any)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filterStatus === status
                    ? "bg-primary text-white"
                    : "bg-white border border-border text-foreground hover:border-primary"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* Reports Table */}
          <div className="bg-white border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Reported User
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Reason
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Reported
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredReports.length > 0 ? (
                    filteredReports.map(report => (
                      <tr key={report.id} className="hover:bg-secondary/30 transition">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">{report.reportedUserName}</p>
                            <p className="text-xs text-muted-foreground">
                              ID: {report.reportedUserId}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded border ${getReasonBadgeColor(
                              report.reason
                            )}`}
                          >
                            {report.reason.charAt(0).toUpperCase() +
                              report.reason.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded border ${getStatusBadgeColor(
                              report.status
                            )}`}
                          >
                            {report.status.charAt(0).toUpperCase() +
                              report.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">
                          {new Date(report.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedReport(report)}
                          >
                            Review
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center">
                        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                        <p className="text-muted-foreground">No reports found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Report Detail Modal */}
          {selectedReport && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-border p-6">
                  <h2 className="text-2xl font-bold">Report Details</h2>
                </div>

                <div className="p-6 space-y-6">
                  {/* Report Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Reported User</p>
                      <p className="font-semibold">{selectedReport.reportedUserName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Reported By</p>
                      <p className="font-semibold">{selectedReport.reporterName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Reason</p>
                      <span
                        className={`inline-block text-xs font-semibold px-3 py-1 rounded border mt-1 ${getReasonBadgeColor(
                          selectedReport.reason
                        )}`}
                      >
                        {selectedReport.reason.charAt(0).toUpperCase() +
                          selectedReport.reason.slice(1)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span
                        className={`inline-block text-xs font-semibold px-3 py-1 rounded border mt-1 ${getStatusBadgeColor(
                          selectedReport.status
                        )}`}
                      >
                        {selectedReport.status.charAt(0).toUpperCase() +
                          selectedReport.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Description</p>
                    <p className="text-foreground bg-secondary/50 rounded-lg p-4">
                      {selectedReport.description}
                    </p>
                  </div>

                  {/* Admin Notes */}
                  {selectedReport.adminNotes && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Admin Notes</p>
                      <p className="text-foreground bg-blue-50 border border-blue-200 rounded-lg p-4">
                        {selectedReport.adminNotes}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {selectedReport.status === "pending" && (
                    <div className="space-y-3 pt-4 border-t border-border">
                      <p className="text-sm font-medium">Take Action</p>
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleResolveReport(selectedReport.id, "warning")
                          }
                          disabled={actionLoading}
                          className="border-yellow-200 text-yellow-700"
                        >
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Issue Warning
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleResolveReport(selectedReport.id, "suspension")
                          }
                          disabled={actionLoading}
                          className="border-orange-200 text-orange-700"
                        >
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Suspend
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleResolveReport(selectedReport.id, "ban")
                          }
                          disabled={actionLoading}
                          className="border-destructive/20 text-destructive col-span-2"
                        >
                          <Ban className="h-4 w-4 mr-2" />
                          Ban User
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleResolveReport(selectedReport.id, "none")
                          }
                          disabled={actionLoading}
                          className="col-span-2"
                        >
                          Close Report (No Action)
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Close Button */}
                  <div className="pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedReport(null)}
                      className="w-full"
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
