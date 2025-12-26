import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Users,
  MapPin,
  Clock,
  Shield,
  TrendingUp,
  ArrowRight,
  Star,
  Zap,
} from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Get Things Done <span className="text-primary">Together</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  TaskFlow connects people who need help with those who can help. 
                  Whether you need a quick errand run or want to earn money completing tasks, 
                  we've got you covered.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white font-semibold"
                  onClick={() => navigate("/signup")}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/browse")}
                >
                  Browse Tasks
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 pt-4 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="font-medium">12,000+ Tasks Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  <span className="font-medium">5,000+ Active Users</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Illustration */}
            <div className="relative hidden md:block">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="space-y-4 w-full">
                  <div className="bg-white rounded-lg p-4 shadow-lg border border-border">
                    <div className="h-3 bg-primary/30 rounded w-3/4 mb-2"></div>
                    <div className="h-2 bg-muted rounded w-full"></div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-lg border border-border">
                    <div className="h-3 bg-accent/30 rounded w-2/3 mb-2"></div>
                    <div className="h-2 bg-muted rounded w-full"></div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-lg border border-border">
                    <div className="h-3 bg-primary/30 rounded w-4/5 mb-2"></div>
                    <div className="h-2 bg-muted rounded w-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How TaskFlow Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              It's simple. Whether you're requesting a task or completing one, 
              our platform makes it seamless and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Users className="h-8 w-8" />,
                title: "Sign Up",
                description: "Create your account in seconds with your email or phone.",
              },
              {
                icon: <MapPin className="h-8 w-8" />,
                title: "Post or Browse",
                description: "Request an errand or browse available tasks in your area.",
              },
              {
                icon: <Clock className="h-8 w-8" />,
                title: "Connect & Accept",
                description: "Match with reliable runners and confirm the details.",
              },
              {
                icon: <CheckCircle2 className="h-8 w-8" />,
                title: "Complete & Rate",
                description: "Get the task done and rate your experience.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="relative p-6 bg-secondary/50 rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute -right-8 top-8 text-primary/30">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose TaskFlow?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for trust, security, and convenience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="h-6 w-6" />,
                title: "Verified Users",
                description: "All users go through verification for a safe and secure experience.",
              },
              {
                icon: <Zap className="h-6 w-6" />,
                title: "Real-Time Notifications",
                description: "Stay updated instantly when tasks are posted, accepted, or completed.",
              },
              {
                icon: <TrendingUp className="h-6 w-6" />,
                title: "Rating System",
                description: "Build your reputation with ratings and reviews from the community.",
              },
              {
                icon: <MapPin className="h-6 w-6" />,
                title: "Location-Based",
                description: "Find tasks near you with integrated map services.",
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: "Secure Payments",
                description: "Multiple payment options with escrow protection for every transaction.",
              },
              {
                icon: <Star className="h-6 w-6" />,
                title: "24/7 Support",
                description: "Our team is always ready to help resolve any issues or disputes.",
              },
            ].map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of users who are making their lives easier by connecting 
            for tasks and errands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 font-semibold"
              onClick={() => navigate("/signup")}
            >
              Sign Up Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate("/browse")}
            >
              Browse Available Tasks
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
