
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
import { UserRegistration } from "./components/dashboard/UserRegistration";
import React, { useState, useEffect } from 'react';
import { getCurrentUser } from "@/services/httpservice";

import {
  login,
  logout,
  uploadFile,
  addUser,
  addStation,
} from "./services/httpservice";                


const queryClient = new QueryClient();


// const App = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

 
//   const handleLogin = (credentials: { username: string; password: string; captcha: string }) => {
//     // In a real application, you would validate credentials with your backend
    
//     console.log('Login attempt:', credentials);
//     setIsAuthenticated(true);
//   };
  
  
//   const handleLogout = () => {
//     setIsAuthenticated(false);
//   };
  

//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <div className="min-h-screen">
//             <Routes>
//               <Route path="/" element={!isAuthenticated ? <Index /> : <Navigate to="/dashboard/upload" replace />} />
//               <Route path="/login" element={!isAuthenticated ? <LoginForm onLogin={handleLogin} /> : <Navigate to="/dashboard/upload" replace />} />
//               <Route path="/file-status" element={<FileStatus />} />
//               <Route path="/dashboard/*" element={isAuthenticated ? <Dashboard onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
//               <Route path="*" element={<NotFound />} />
//             </Routes>

            
//           </div>
//         </BrowserRouter>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'basic_user' | null>(null);
 
//   useEffect(() => {
//   const fetchUserRole = async () => {
//     try {
//       const user = await getCurrentUser();
//       setUserRole(user.role); // should be 'admin' or 'basic_user'
//     } catch (err) {
//       console.error(err);
//       setIsAuthenticated(false); // force login
      
//     }
//   };
//   fetchUserRole();
// }, []);
  


//   // ✅ Check token on app load
//   useEffect(() => {
//     const token = localStorage.getItem("authToken");
//     if (token) {
//       setIsAuthenticated(true);
      
//     }
//   }, []);
useEffect(() => {
  const initAuth = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      setIsAuthenticated(false);
      setUserRole(null);
      return;
    }

    try {
      const user = await getCurrentUser();
      setUserRole(user.role); // admin | basic_user
      setIsAuthenticated(true);
    } catch (err) {
      console.error(err);
      setIsAuthenticated(false);
      setUserRole(null);
    }
  };

  initAuth();
}, []); // ✅ only run once


  const handleLogin = (accessToken: string, refreshToken: string ) => {
    console.log("Login successful ✅");
    console.log("Access Token:", accessToken);
    console.log("Refresh Token:", refreshToken);

    // ✅ Save tokens
    localStorage.setItem("authToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);

    
    // // ✅ Update state
    setIsAuthenticated(true);
   
     
    
   
  };
   if (isAuthenticated === null) {
    // ⏳ show a spinner or nothing while checking
    return null;
  }


  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("refreshToken");
    setIsAuthenticated(false);
     
  };



  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen">
             {/* <Routes>
              <Route path="/" element={!isAuthenticated ? <Index /> : <Navigate to="/dashboard/upload" replace />}/>
              <Route path="/login" element={!isAuthenticated ? (<LoginForm onLogin={handleLogin} />) : (<Navigate to="/dashboard/upload" replace />)}/>
              <Route path="/file-status" element={<FileStatus />} />
              <Route path="/dashboard/*" element={isAuthenticated && userRole ? (<Dashboard onLogout={handleLogout} userRole={userRole} />) : (<Navigate to="/login" replace />)}/>
              <Route path="*" element={<NotFound />} />
            </Routes>   */}
            <Routes>
                <Route path="/" element={ !isAuthenticated ? ( <Index />) : userRole === "admin" ? (<Navigate to="/dashboard/users" replace />) : (<Navigate to="/dashboard/upload" replace />)}/>

                <Route path="/login" element={!isAuthenticated ? (<LoginForm onLogin={handleLogin} />) : userRole === "admin" ? (<Navigate to="/dashboard/users" replace />) : (<Navigate to="/dashboard/upload" replace />) }/>
                <Route path="/file-status" element={<FileStatus />} />

                {/* Dashboard layout for both admin and basic users */}
                <Route path="/dashboard/*" element={isAuthenticated && userRole ? (<Dashboard onLogout={handleLogout} userRole={userRole} />) : (<Navigate to="/login" replace />)}/>

                <Route path="*" element={<NotFound />} />
              </Routes>

            

          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
    
  );
};

export default App;

