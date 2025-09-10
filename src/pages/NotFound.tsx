import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Shield, Home } from "lucide-react";
import { ProfessionalButton } from "@/components/ui/professional-button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-background p-4">
      <div className="text-center space-y-6">
        <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-card">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-foreground">404</h1>
          <h2 className="text-2xl font-semibold text-foreground">Page Not Found</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <div className="space-y-4">
          <Link to="/">
            <ProfessionalButton variant="professional" size="lg" className="flex items-center gap-2 mx-auto">
              <Home className="w-4 h-4" />
              Return to Home
            </ProfessionalButton>
          </Link>
          <Link to="/login">
            <ProfessionalButton variant="outline" size="default" className="ml-4">
              Go to Login
            </ProfessionalButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
