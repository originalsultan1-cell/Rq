import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReportUserModal from "@/components/ReportUserModal";
import { Send, ArrowLeft, AlertCircle, Flag } from "lucide-react";
import { ChatMessage } from "@shared/api";

interface ChatMessageUI extends ChatMessage {
  isOwn?: boolean;
}

export default function Chat() {
  const { errandId } = useParams<{ errandId: string }>();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessageUI[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");
  const [otherPartyName, setOtherPartyName] = useState("");
  const [otherPartyId, setOtherPartyId] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/signin");
      return;
    }

    try {
      const parsedUser = JSON.parse(user);
      setIsAuthenticated(true);
      setCurrentUserId(parsedUser.id);
    } catch {
      navigate("/signin");
    }
  }, [navigate]);

  useEffect(() => {
    // Mock messages for demo
    const mockMessages: ChatMessageUI[] = [
      {
        id: "msg_1",
        errandId: errandId || "",
        senderId: "user_1",
        senderName: "Sarah M.",
        message: "Hi! Are you available to help with the grocery shopping today?",
        createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        isOwn: currentUserId === "user_1",
      },
      {
        id: "msg_2",
        errandId: errandId || "",
        senderId: currentUserId,
        senderName: "You",
        message: "Yes! I'm free this afternoon. What time works for you?",
        createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
        isOwn: true,
      },
      {
        id: "msg_3",
        errandId: errandId || "",
        senderId: "user_1",
        senderName: "Sarah M.",
        message: "Great! Around 3 PM would be perfect. I'll send you the list.",
        createdAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
        isOwn: currentUserId === "user_1",
      },
    ];

    setMessages(mockMessages);
    const otherName = currentUserId === "user_1" ? "Task Runner" : "Sarah M.";
    const otherId = currentUserId === "user_1" ? "user_2" : "user_1";
    setOtherPartyName(otherName);
    setOtherPartyId(otherId);
  }, [errandId, currentUserId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!messageInput.trim()) return;

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));

      const newMessage: ChatMessageUI = {
        id: `msg_${Date.now()}`,
        errandId: errandId || "",
        senderId: currentUserId,
        senderName: "You",
        message: messageInput,
        createdAt: new Date().toISOString(),
        isOwn: true,
      };

      setMessages(prev => [...prev, newMessage]);
      setMessageInput("");
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-6">
        <div className="container mx-auto px-4 h-[calc(100vh-200px)] flex flex-col max-w-2xl">
          {/* Chat Header */}
          <div className="bg-white border border-border rounded-t-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/dashboard")}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h2 className="font-semibold text-lg">{otherPartyName}</h2>
                <p className="text-xs text-muted-foreground">Errand #{errandId}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                {otherPartyName.charAt(0)}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowReportModal(true)}
                className="gap-1 text-destructive border-destructive/20 hover:bg-destructive/10"
              >
                <Flag className="h-4 w-4" />
                Report
              </Button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 bg-white border-x border-border overflow-y-auto p-4 space-y-4">
            {messages.length > 0 ? (
              <>
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs rounded-lg px-4 py-2 ${
                        msg.isOwn
                          ? "bg-primary text-white"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs mt-1 opacity-70">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">No messages yet. Start a conversation!</p>
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="bg-white border border-border rounded-b-lg p-4">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                disabled={loading}
                className="flex-1"
              />
              <Button
                type="submit"
                disabled={loading || !messageInput.trim()}
                size="sm"
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
                Send
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="font-medium mb-1">Chat Tips</p>
              <ul className="space-y-1 text-xs">
                <li>• Keep communication professional and respectful</li>
                <li>• Use this chat to confirm details and coordinate</li>
                <li>• Both parties can report if communication is inappropriate</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Report Modal */}
        <ReportUserModal
          isOpen={showReportModal}
          onClose={() => setShowReportModal(false)}
          reportedUserId={otherPartyId}
          reportedUserName={otherPartyName}
          errandId={errandId}
          onSubmit={(report) => {
            console.log("Report submitted:", report);
          }}
        />
      </div>
    </Layout>
  );
}
