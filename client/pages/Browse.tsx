import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MapPin,
  Clock,
  DollarSign,
  Star,
  ChevronRight,
  Search,
  Filter,
  AlertCircle,
} from "lucide-react";

interface Errand {
  id: string;
  title: string;
  description: string;
  location: string;
  postedBy: string;
  postedByRating: number;
  paymentAmount: number;
  timeEstimate: string;
  category: string;
  status: "posted" | "accepted";
  createdAt: string;
}

const MOCK_ERRANDS: Errand[] = [
  {
    id: "1",
    title: "Grocery Shopping",
    description: "Buy groceries from Whole Foods. List will be provided.",
    location: "San Francisco, CA",
    postedBy: "Sarah M.",
    postedByRating: 4.8,
    paymentAmount: 35,
    timeEstimate: "1-2 hours",
    category: "Shopping",
    status: "posted",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Package Delivery",
    description: "Deliver 3 packages to different addresses in downtown.",
    location: "Downtown, San Francisco",
    postedBy: "John D.",
    postedByRating: 4.9,
    paymentAmount: 50,
    timeEstimate: "2-3 hours",
    category: "Delivery",
    status: "posted",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    title: "Dog Walking",
    description: "Walk my golden retriever for 30 minutes in the park.",
    location: "Park Street, SF",
    postedBy: "Emily R.",
    postedByRating: 5.0,
    paymentAmount: 25,
    timeEstimate: "30 minutes",
    category: "Pet Care",
    status: "posted",
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    title: "Office Cleaning",
    description: "Basic cleaning of small office space (500 sq ft).",
    location: "Financial District, SF",
    postedBy: "Mike T.",
    postedByRating: 4.7,
    paymentAmount: 60,
    timeEstimate: "1.5 hours",
    category: "Cleaning",
    status: "posted",
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    title: "Move Furniture",
    description: "Help move furniture from apartment to storage unit.",
    location: "Mission District, SF",
    postedBy: "Lisa K.",
    postedByRating: 4.6,
    paymentAmount: 80,
    timeEstimate: "3 hours",
    category: "Moving",
    status: "posted",
    createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    title: "Tech Setup",
    description: "Help set up new laptop and transfer files from old one.",
    location: "Home, San Francisco",
    postedBy: "Robert P.",
    postedByRating: 4.9,
    paymentAmount: 45,
    timeEstimate: "2 hours",
    category: "Tech",
    status: "posted",
    createdAt: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
  },
];

export default function Browse() {
  const [errands, setErrands] = useState<Errand[]>(MOCK_ERRANDS);
  const [filteredErrands, setFilteredErrands] = useState<Errand[]>(MOCK_ERRANDS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [userAuthenticated, setUserAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setUserAuthenticated(!!user);
  }, []);

  useEffect(() => {
    const filtered = errands.filter(errand => {
      const matchesSearch =
        errand.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        errand.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        errand.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || errand.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    setFilteredErrands(filtered);
  }, [searchTerm, selectedCategory, errands]);

  const categories = ["all", ...new Set(errands.map(e => e.category))];

  const formatTime = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <Layout>
      <div className="min-h-screen py-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Errands</h1>
            <p className="text-muted-foreground">
              Find tasks you can complete and earn money
            </p>
          </div>

          {!userAuthenticated && (
            <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex gap-3">
              <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900">
                  Sign up to start accepting tasks and earning money!
                </p>
              </div>
            </div>
          )}

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search errands by title, description, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition ${
                    selectedCategory === category
                      ? "bg-primary text-white"
                      : "bg-white border border-border text-foreground hover:border-primary"
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            {filteredErrands.length > 0 ? (
              filteredErrands.map(errand => (
                <div
                  key={errand.id}
                  className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded">
                          {errand.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(errand.createdAt)}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-1">{errand.title}</h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {errand.description}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-accent">
                        ${errand.paymentAmount}
                      </div>
                      <p className="text-xs text-muted-foreground">Total</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{errand.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{errand.timeEstimate}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">
                          {errand.postedByRating}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        from {errand.postedBy}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                      disabled={!userAuthenticated}
                    >
                      {userAuthenticated ? "Accept Task" : "Sign In to Accept"}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  No errands found matching your criteria.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
