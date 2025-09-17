
import { Link, useLocation } from 'react-router-dom';
import { Shield, Upload, Users, FileText, Settings, LogOut, Menu } from 'lucide-react';
import { ProfessionalButton } from "@/components/ui/professional-button";
import { getCurrentUser } from "@/services/httpservice";
import React, { useEffect, useState } from "react";

interface NavigationProps {
  onLogout: () => void;
   userRole: 'admin' | 'basic_user'; // Add this pro
}

export const Navigation: React.FC<NavigationProps> = ({ onLogout,userRole }) => {
  const location = useLocation();
  const [username, setUsername] = useState<string>("");
  const [isStaff, setIsStaff] = useState<boolean | null>(null); // null while loading
  //const [userRole, setUserRole] = useState<string>("");
  //  useEffect(() => {
  //   const fetchUser = async () => {
  //     try {
  //       const user = await getCurrentUser();
  //       setUsername(user.username);
  //     } catch (err) {
  //       console.error("Failed to fetch user:", err);
  //     }
  //   };

  //   fetchUser();
  // }, []);
 useEffect(() => {
  const fetchUser = async () => {
    try {
      const user = await getCurrentUser();
      setUsername(user.username);
      //setUserRole(user.role); // <-- important
    } catch (err) {
      console.error("Failed to fetch user:", err);
    }
  };

  fetchUser();
}, []);

  
  const navItems = [
    { id: 'status', path: '/dashboard/status', label: 'File Status', icon: FileText },
    { id: 'upload', path: '/dashboard/upload', label: 'Upload File', icon: Upload },
    { id: 'users', path: '/dashboard/users', label: 'Add User/Station', icon: Users },
    { id: 'settings', path: '/dashboard/settings', label: 'Change Password', icon: Settings },
  ];
  const visibleNavItems = userRole === 'basic_user' 
  ? navItems.filter(item => item.id === 'upload') // only Upload
  // : navItems; // admin sees all
   : navItems.filter(item => item.id !== 'upload') 



  return (
    <nav className="bg-white shadow-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-button">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Meter Data Processing</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Meter Data Monitoring System</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.id} to={item.path}>
                  <ProfessionalButton
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className="flex items-center gap-2 px-4 py-2"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </ProfessionalButton>
                </Link>
              );
            })}  */}
            {visibleNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.id} to={item.path}>
                    <ProfessionalButton
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className="flex items-center gap-2 px-4 py-2"
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{item.label}</span>
                    </ProfessionalButton>
                  </Link>
                );
              })}

          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-foreground"> {username || "Loading..."}</p>
              <p className="text-xs text-muted-foreground">Grid Operations</p>
            </div>
            <ProfessionalButton
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </ProfessionalButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <ProfessionalButton variant="ghost" size="sm">
              <Menu className="w-5 h-5" />
            </ProfessionalButton>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-3 pt-2 border-t border-border mt-2">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.id} to={item.path}>
                  <ProfessionalButton
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className="flex items-center gap-2 justify-start w-full"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">{item.label}</span>
                  </ProfessionalButton>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};