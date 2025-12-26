import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, AlertCircle } from "lucide-react";

interface ReportUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportedUserId: string;
  reportedUserName: string;
  errandId?: string;
  onSubmit?: (report: ReportData) => void;
}

interface ReportData {
  reportedUserId: string;
  errandId?: string;
  reason: "abuse" | "fraud" | "delay" | "incomplete" | "other";
  description: string;
}

const REPORT_REASONS = [
  { value: "abuse", label: "Abusive or Harassing Behavior" },
  { value: "fraud", label: "Fraudulent or Scam Activity" },
  { value: "delay", label: "Excessive Delays" },
  { value: "incomplete", label: "Task Not Completed Properly" },
  { value: "other", label: "Other" },
];

export default function ReportUserModal({
  isOpen,
  onClose,
  reportedUserId,
  reportedUserName,
  errandId,
  onSubmit,
}: ReportUserModalProps) {
  const [reason, setReason] = useState<"abuse" | "fraud" | "delay" | "incomplete" | "other">("other");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!description.trim()) {
      setError("Please provide details about your report");
      return;
    }

    if (description.length < 10) {
      setError("Description must be at least 10 characters");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const reportData: ReportData = {
        reportedUserId,
        errandId,
        reason,
        description,
      };

      if (onSubmit) {
        onSubmit(reportData);
      }

      setSubmitted(true);

      // Auto close after 2 seconds
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (err) {
      setError("Failed to submit report. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setReason("other");
    setDescription("");
    setError("");
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-white">
          <h2 className="text-xl font-bold">Report User</h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-secondary rounded-lg transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* User Info */}
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Reporting</p>
              <p className="font-semibold">{reportedUserName}</p>
            </div>

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex gap-2">
                <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <span className="text-sm text-destructive">{error}</span>
              </div>
            )}

            {/* Reason */}
            <div>
              <label htmlFor="reason" className="block text-sm font-medium mb-2">
                Reason for Report <span className="text-destructive">*</span>
              </label>
              <select
                id="reason"
                value={reason}
                onChange={e => setReason(e.target.value as any)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                {REPORT_REASONS.map(r => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium mb-2">
                Details <span className="text-destructive">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Provide specific details about the issue..."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {description.length}/500 characters
              </p>
            </div>

            {/* Info Box */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-900">
                False reports may result in action against your account. Please ensure your report is accurate.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 pt-4 border-t border-border">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-destructive hover:bg-destructive/90 text-white"
              >
                {loading ? "Submitting..." : "Submit Report"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
              <AlertCircle className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">Report Submitted</h3>
            <p className="text-sm text-muted-foreground">
              Thank you for your report. Our team will review it shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
