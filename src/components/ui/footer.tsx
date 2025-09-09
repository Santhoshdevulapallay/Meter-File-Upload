import React from 'react';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-foreground">Grid-India Power Transmission</p>
              <p className="text-xs text-muted-foreground">Meter Data Monitoring System</p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm font-medium text-primary italic">
              "Reliability, Security and Economy in Power Transmission"
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              © 2024 Grid Corporation of India Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};