import React, { useState } from 'react';
import { Navigation } from '@/components/dashboard/Navigation';
import { FileUpload } from '@/components/dashboard/FileUpload';
import { UserRegistration } from '@/components/dashboard/UserRegistration';
import { Footer } from '@/components/ui/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle, Clock, AlertCircle, Settings, Eye } from 'lucide-react';
import { ProfessionalButton } from "@/components/ui/professional-button";

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('upload-file');

  const fileStatusData = [
    {
      id: 1,
      fileName: 'DNH001_meter_data_2024_01.npc',
      station: 'Delhi North - DNH001',
      uploadDate: '2024-01-15',
      status: 'processed',
      fileType: 'Meter Data .npc'
    },
    {
      id: 2,
      fileName: 'MBC002_load_analysis_2024_01.csv',
      station: 'Mumbai Central - MBC002',
      uploadDate: '2024-01-14',
      status: 'processing',
      fileType: 'Load Data .csv'
    },
    {
      id: 3,
      fileName: 'KLE003_transmission_report.pdf',
      station: 'Kolkata East - KLE003',
      uploadDate: '2024-01-13',
      status: 'failed',
      fileType: 'Transmission Report .pdf'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processed': return <CheckCircle className="w-4 h-4 text-success" />;
      case 'processing': return <Clock className="w-4 h-4 text-primary" />;
      case 'failed': return <AlertCircle className="w-4 h-4 text-destructive" />;
      default: return <FileText className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      processed: 'bg-success/10 text-success border-success/20',
      processing: 'bg-primary/10 text-primary border-primary/20',
      failed: 'bg-destructive/10 text-destructive border-destructive/20'
    };
    
    return (
      <Badge className={`${variants[status as keyof typeof variants]} capitalize`}>
        {status}
      </Badge>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'file-status':
        return (
          <div className="max-w-6xl mx-auto p-6">
            <Card className="shadow-elevated border-0 bg-gradient-card">
              <CardHeader className="pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-button">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">File Status</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Monitor the status of uploaded files and processing results
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fileStatusData.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border hover:shadow-card transition-all duration-200">
                      <div className="flex items-center gap-4">
                        {getStatusIcon(file.status)}
                        <div>
                          <h4 className="font-medium text-foreground">{file.fileName}</h4>
                          <p className="text-sm text-muted-foreground">{file.station} • {file.fileType}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Uploaded on {file.uploadDate}</p>
                          {getStatusBadge(file.status)}
                        </div>
                        <ProfessionalButton variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                          View
                        </ProfessionalButton>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      
      case 'upload-file':
        return <FileUpload />;
      
      case 'add-user':
        return <UserRegistration />;
      
      case 'change-password':
        return (
          <div className="max-w-2xl mx-auto p-6">
            <Card className="shadow-elevated border-0 bg-gradient-card">
              <CardHeader className="pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-button">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">Change Password</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Update your account password for security
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">
                  Password change functionality will be implemented based on authentication system requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        );
      
      default:
        return <FileUpload />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background flex flex-col">
      <Navigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={onLogout} 
      />
      
      <main className="flex-1 animate-fade-in">
        {renderTabContent()}
      </main>
      
      <Footer />
    </div>
  );
};