import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, Briefcase, LogOut, User, Shield } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        setIsAuthenticated(true);
        setUserName(parsedUser.name || parsedUser.email);
      } catch {
        setIsAuthenticated(false);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="bg-primary p-2 rounded-lg">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <span className="text-primary">TaskFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {isAuthenticated ? (
              <>
                <Link
                  to="/browse"
                  className={`text-sm font-medium transition ${
                    isActive("/browse")
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  Browse Errands
                </Link>
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition ${
                    isActive("/dashboard")
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/post"
                  className={`text-sm font-medium transition ${
                    isActive("/post")
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  Post Errand
                </Link>
                <Link
                  to="/admin/reports"
                  className={`text-sm font-medium transition flex items-center gap-1 ${
                    isActive("/admin/reports")
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/browse"
                  className={`text-sm font-medium transition ${
                    isActive("/browse")
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  Browse Errands
                </Link>
              </>
            )}
          </nav>

          {/* Auth Buttons / User Menu */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-sm">
                  <User className="h-4 w-4" />
                  <span className="font-medium">{userName}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/signin")}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate("/signup")}
                  className="bg-primary hover:bg-primary/90"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-3">
            <Link
              to="/browse"
              className="block text-sm font-medium text-foreground hover:text-primary p-2"
              onClick={() => setIsOpen(false)}
            >
              Browse Errands
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className="block text-sm font-medium text-foreground hover:text-primary p-2"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/post"
                  className="block text-sm font-medium text-foreground hover:text-primary p-2"
                  onClick={() => setIsOpen(false)}
                >
                  Post Errand
                </Link>
                <Link
                  to="/admin/reports"
                  className="block text-sm font-medium text-foreground hover:text-primary p-2 flex items-center gap-1"
                  onClick={() => setIsOpen(false)}
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Link>
              </>
            )}
            <div className="pt-2 border-t space-y-2">
              {isAuthenticated ? (
                <>
                  <div className="px-2 py-2 text-sm font-medium">{userName}</div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigate("/signin");
                      setIsOpen(false);
                    }}
                    className="w-full"
                  >
                    Sign In
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      navigate("/signup");
                      setIsOpen(false);
                    }}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
