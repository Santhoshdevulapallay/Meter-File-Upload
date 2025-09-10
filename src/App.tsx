import React, { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginForm } from "./components/auth/LoginForm";
import { Dashboard } from "./pages/Dashboard";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FileStatus from "./pages/FileStatus";

import {
  login,
  logout,
  uploadFile,
  addUser,
  addStation,
} from "./services/httpservice";                


const queryClient = new QueryClient();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (credentials: { username: string; password: string; captcha: string }) => {
    // In a real application, you would validate credentials with your backend
    console.log('Login attempt:', credentials);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={!isAuthenticated ? <Index /> : <Navigate to="/dashboard" replace />} />
              <Route path="/login" element={!isAuthenticated ? <LoginForm onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />} />
              <Route path="/file-status" element={<FileStatus />} />
              <Route path="/dashboard/*" element={isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
