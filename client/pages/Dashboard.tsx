import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  DollarSign,
  Plus,
  Star,
  AlertCircle,
  Home,
} from "lucide-react";

interface DashboardTask {
  id: string;
  title: string;
  status: "posted" | "accepted" | "in-progress" | "completed";
  amount: number;
  location: string;
  postedDate: string;
  acceptedDate?: string;
  userRole: "requester" | "runner";
}

const MOCK_TASKS: DashboardTask[] = [
  {
    id: "1",
    title: "Grocery Shopping",
    status: "in-progress",
    amount: 35,
    location: "San Francisco, CA",
    postedDate: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    acceptedDate: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    userRole: "requester",
  },
  {
    id: "2",
    title: "Move Furniture",
    status: "completed",
    amount: 80,
    location: "Mission District, SF",
    postedDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    acceptedDate: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
    userRole: "requester",
  },
  {
    id: "3",
    title: "Dog Walking",
    status: "accepted",
    amount: 25,
    location: "Park Street, SF",
    postedDate: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    acceptedDate: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    userRole: "runner",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [userType, setUserType] = useState("");
  const [tasks, setTasks] = useState<DashboardTask[]>(MOCK_TASKS);
  const [activeTab, setActiveTab] = useState<"all" | "posted" | "accepted">(
    "all"
  );

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/signin");
      return;
    }

    try {
      const parsedUser = JSON.parse(user);
      setIsAuthenticated(true);
      setUserName(parsedUser.name || parsedUser.email);
      setUserType(parsedUser.userType);
    } catch {
      navigate("/signin");
    }
  }, [navigate]);

  const filteredTasks = tasks.filter(task => {
    if (activeTab === "posted") return task.userRole === "requester";
    if (activeTab === "accepted") return task.userRole === "runner";
    return true;
  });

  const stats = {
    totalEarnings: tasks
      .filter(t => t.status === "completed" && t.userRole === "runner")
      .reduce((sum, t) => sum + t.amount, 0),
    activeTasks: tasks.filter(t => t.status === "in-progress").length,
    completedTasks: tasks.filter(t => t.status === "completed").length,
    rating: 4.8,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-accent/10 text-accent border-accent/20";
      case "in-progress":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "accepted":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getStatusLabel = (status: string) => {
    return status
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen py-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, {userName}!
              </h1>
              <p className="text-muted-foreground">
                Here's your TaskFlow dashboard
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

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Total Earnings
                </span>
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold">${stats.totalEarnings}</p>
              <p className="text-xs text-muted-foreground mt-1">From completed tasks</p>
            </div>

            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Active Tasks
                </span>
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold">{stats.activeTasks}</p>
              <p className="text-xs text-muted-foreground mt-1">In progress</p>
            </div>

            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Completed
                </span>
                <CheckCircle2 className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold">{stats.completedTasks}</p>
              <p className="text-xs text-muted-foreground mt-1">Total tasks</p>
            </div>

            <div className="bg-white border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  Rating
                </span>
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-3xl font-bold">{stats.rating}</p>
              <p className="text-xs text-muted-foreground mt-1">Out of 5.0</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Button
              className="bg-primary hover:bg-primary/90 text-white h-12 text-base gap-2"
              onClick={() => navigate("/post")}
            >
              <Plus className="h-5 w-5" />
              Post New Errand
            </Button>
            <Button
              variant="outline"
              className="h-12 text-base gap-2"
              onClick={() => navigate("/browse")}
            >
              <Briefcase className="h-5 w-5" />
              Browse Available Tasks
            </Button>
          </div>

          {/* Tabs */}
          <div className="bg-white border border-border rounded-lg">
            <div className="flex border-b border-border">
              {["all", "posted", "accepted"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-6 py-3 font-medium transition ${
                    activeTab === tab
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === "all"
                    ? "All Tasks"
                    : tab === "posted"
                    ? "Posted by Me"
                    : "Accepted by Me"}
                </button>
              ))}
            </div>

            <div className="divide-y divide-border">
              {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                  <div key={task.id} className="p-6 hover:bg-secondary/30 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{task.title}</h3>
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full border ${getStatusColor(
                              task.status
                            )}`}
                          >
                            {getStatusLabel(task.status)}
                          </span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {task.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            ${task.amount}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => navigate(`/chat/${task.id}`)}
                        >
                          Message
                        </Button>
                        {task.status === "in-progress" && (
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Mark Complete
                          </Button>
                        )}
                        {task.status === "accepted" && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            Start Task
                          </Button>
                        )}
                        {task.status === "posted" && (
                          <Button size="sm" variant="outline">
                            View Responses
                          </Button>
                        )}
                        {task.status === "completed" && (
                          <Button size="sm" variant="outline">
                            Leave Rating
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-4">
                    {activeTab === "posted"
                      ? "You haven't posted any errands yet"
                      : activeTab === "accepted"
                      ? "You haven't accepted any tasks yet"
                      : "No tasks found"}
                  </p>
                  {activeTab === "posted" && (
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      onClick={() => navigate("/post")}
                    >
                      Post Your First Errand
                    </Button>
                  )}
                  {activeTab === "accepted" && (
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      onClick={() => navigate("/browse")}
                    >
                      Browse Available Tasks
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
