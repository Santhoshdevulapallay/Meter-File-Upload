// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { Navigation } from '@/components/dashboard/Navigation';
// import { FileUpload } from '@/components/dashboard/FileUpload';
// import { UserRegistration } from '@/components/dashboard/UserRegistration';
// import { Footer } from '@/components/ui/footer';
// import FileStatus from '@/pages/FileStatus';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Settings } from 'lucide-react';

// interface DashboardProps {
//   onLogout: () => void;
// }

// export const Dashboard: React.FC<DashboardProps> = ({ onLogout}) => {


//   const ChangePasswordPage = () => (
//     <div className="max-w-2xl mx-auto p-6">
//       <Card className="shadow-elevated border-0 bg-gradient-card">
//         <CardHeader className="pb-6">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-button">
//               <Settings className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <CardTitle className="text-2xl font-bold text-foreground">Change Password</CardTitle>
//               <CardDescription className="text-muted-foreground">
//                 Update your account password for security
//               </CardDescription>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <p className="text-center text-muted-foreground py-8">
//             Password change functionality will be implemented based on authentication system requirements.
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-background flex flex-col">
//       <Navigation onLogout={onLogout} />
      
//       <main className="flex-1 animate-fade-in">
        
//         <Routes>
//         {/* <Route path="/" element={<Navigate to="upload" replace />} />   relative redirect */}
//          <Route index element={<Navigate to="upload" replace />} />
//         <Route path="upload" element={<FileUpload />} />                {/* no leading "/" */}
//         <Route path="status" element={<FileStatus />} />
//         <Route path="users" element={<UserRegistration />} />
//         <Route path="settings" element={<ChangePasswordPage />} />
//       </Routes>
//       </main>
      
//       <Footer />
//     </div>
    
//   );
// };


import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from '@/components/dashboard/Navigation';
import { FileUpload } from '@/components/dashboard/FileUpload';
import { UserRegistration } from '@/components/dashboard/UserRegistration';
import FileStatus from '@/pages/FileStatus';
import { Footer } from '@/components/ui/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
  userRole: 'admin' | 'basic_user';   // pass this from parent after login
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout, userRole }) => {
  const ChangePasswordPage = () => (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
          <CardDescription>Update your account password</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">Coming soon…</p>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-background flex flex-col">
      {/* Navigation receives userRole to hide/show links */}
      <Navigation onLogout={onLogout} userRole={userRole} />

      <main className="flex-1">
        <Routes>
          {/* default redirect */}
          <Route index element={
            <Navigate to={userRole === 'admin' ? 'users' : 'upload'} replace />
          } />

          {/* basic user: can upload only */}
          {userRole === 'basic_user' && (
            <Route path="upload" element={<FileUpload userRole={userRole}/>} />
          )}

          {/* admin: manage users, view status, change password */}
          {userRole === 'admin' && (
            <>
              {/* <Route path="upload" element={<FileUpload userRole={userRole}/>} /> */}
              <Route path="users" element={<UserRegistration />} />
              <Route path="status" element={<FileStatus />} />
              <Route path="settings" element={<ChangePasswordPage />} />
            </>
          )}
        </Routes>
      </main>

      <Footer />
    </div>
  );
};
