import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  FileText,
  CheckSquare,
  Archive,
  ArrowRight,
  Users,
} from "lucide-react";

// Trincomalee Campus logo
import trincoLogo from "@/assets/eusl_logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="container mx-auto px-4 py-16">
        {/* Navbar */}
        <nav className="flex items-center justify-between mb-16">
          {/* Left spacer */}
          <div className="w-32" />

          {/* Center Logo */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-white p-2 shadow-lg">
              <img
                src={trincoLogo}
                alt="Trincomalee Campus Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right buttons */}
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button
                variant="ghost"
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Register
              </Button>
            </Link>
          </div>
        </nav>

        {/* Single Centered Heading */}
        <div className="max-w-5xl mx-auto text-center animate-slide-up mb-20">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground leading-snug">
            Examination Paper Moderation, Approval and Repository Management
            System for FAS
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
          <Link to="/register">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>

          <Link to="/login">
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8"
            >
              Sign In
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: FileText,
              title: "Paper Creation",
              desc: "Create and manage examination papers with version control",
            },
            {
              icon: CheckSquare,
              title: "Moderation Workflow",
              desc: "Structured review process with digital approvals",
            },
            {
              icon: Archive,
              title: "Secure Repository",
              desc: "Organized storage by department, year, and course",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <feature.icon className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Roles */}
        <div className="mt-24 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-8">
            Role-Based Access
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {["Lecturer", "2nd Examiner", "Head of Department"].map(
              (role, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full"
                >
                  <Users className="w-4 h-4 text-secondary" />
                  <span className="text-primary-foreground text-sm">
                    {role}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
