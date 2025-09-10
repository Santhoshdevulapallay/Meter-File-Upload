import { Link } from "react-router-dom";
import { Shield, Upload, FileText, Users } from "lucide-react";
import { ProfessionalButton } from "@/components/ui/professional-button";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-card">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground">
            Meter Data Processing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive meter data upload and monitoring system for grid operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <Upload className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">File Upload</h3>
            <p className="text-sm text-muted-foreground">Upload meter data files for processing</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <FileText className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">File Monitoring</h3>
            <p className="text-sm text-muted-foreground">Track upload status and processing</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <Users className="w-8 h-8 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">User Management</h3>
            <p className="text-sm text-muted-foreground">Manage users and stations</p>
          </div>
        </div>

        <div className="space-y-4">
          <Link to="/login">
            <ProfessionalButton variant="professional" size="lg" className="mr-4">
              Access System
            </ProfessionalButton>
          </Link>
          <p className="text-sm text-muted-foreground">
            Secure access to meter data processing system
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
