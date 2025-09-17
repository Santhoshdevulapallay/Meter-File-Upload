import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { UserPlus, CheckCircle, AlertCircle, Building, User, Lock, MapPin } from 'lucide-react';
import { addUser } from "@/services/httpservice";

interface UserData {
  username: string;
  password: string;
  confirmPassword: string;
  stationName: string;
  stationCode: string;
  owner: string;
}

export const UserRegistration: React.FC = () => {
  const [userData, setUserData] = useState<UserData>({
    username: '',
    password: '',
    confirmPassword: '',
    stationName: '',
    stationCode: '',
    owner: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<UserData>>({});

  const stations = [
    { name: 'Delhi North Grid', code: 'DNH001' },
    { name: 'Mumbai Central', code: 'MBC002' },
    { name: 'Kolkata East', code: 'KLE003' },
    { name: 'Chennai South', code: 'CHS004' },
    { name: 'Bangalore West', code: 'BLW005' },
    { name: 'Hyderabad Grid', code: 'HYG006' },
  ];

  const owners = [
    'Grid Corporation of India',
    'State Electricity Board',
    'Private Power Company',
    'Municipal Corporation',
  ];

  const validateForm = (): boolean => {
    const newErrors: Partial<UserData> = {};

    if (!userData.username) {
      newErrors.username = 'Username is required';
    } else if (userData.username.length < 4) {
      newErrors.username = 'Username must be at least 4 characters';
    }

    if (!userData.password) {
      newErrors.password = 'Password is required';
    } else if (userData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (userData.password !== userData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!userData.stationName) {
      newErrors.stationName = 'Station name is required';
    }

    if (!userData.stationCode) {
      newErrors.stationCode = 'Station code is required';
    }

    if (!userData.owner) {
      newErrors.owner = 'Owner is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStationChange = (stationName: string) => {
    const station = stations.find(s => s.name === stationName);
    setUserData(prev => ({
      ...prev,
      stationName,
      stationCode: station?.code || ''
    }));
    
    // Clear station-related errors
    setErrors(prev => ({
      ...prev,
      stationName: undefined,
      stationCode: undefined
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) {
    setStatus("error");
    return;
  }

  setIsLoading(true);
  setStatus("idle");

  try {
    await addUser(
      userData.username,
      userData.owner,
      userData.password,
      userData.stationName,
      userData.stationCode
    );
    setStatus("success");
    setUserData({
      username: "",
      password: "",
      confirmPassword: "",
      stationName: "",
      stationCode: "",
      owner: "",
    });
  } catch (err) {
    console.error(err);
    setStatus("error");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="animate-slide-up">
        <Card className="shadow-elevated border-0 bg-gradient-card">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center shadow-button">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-foreground">Add New User</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Register a new user with station access permissions
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-success mb-2">User Added Successfully!</h3>
                  <p className="text-muted-foreground">
                    The user account has been created and activated.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* User Credentials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-sm font-medium text-foreground">
                      Username *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="username"
                        type="text"
                        value={userData.username}
                        onChange={(e) => {
                          setUserData(prev => ({ ...prev, username: e.target.value }));
                          setErrors(prev => ({ ...prev, username: undefined }));
                        }}
                        className={`pl-10 h-12 ${errors.username ? 'border-destructive' : 'border-border'} focus:ring-2 focus:ring-primary`}
                        placeholder="Enter username"
                      />
                    </div>
                    {errors.username && (
                      <p className="text-sm text-destructive">{errors.username}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                  <Label
                    htmlFor="owner"
                    className="text-sm font-medium text-foreground"
                  >
                    Owner Organization *
                  </Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 z-10" /> 
                    
                    <input
                      id="owner"
                      type="text"
                      value={userData.owner}
                      onChange={(e) => {
                        setUserData((prev) => ({ ...prev, owner: e.target.value }));
                        setErrors((prev) => ({ ...prev, owner: undefined }));
                      }}
                      placeholder="Enter owner organization"
                      className={`pl-10 h-12 w-full rounded-md border ${
                        errors.owner ? "border-destructive" : "border-border"
                      } focus:outline-none focus:ring-2 focus:ring-primary`}
                    />
                  </div>
                  {errors.owner && (
                    <p className="text-sm text-destructive">{errors.owner}</p>
                  )}
                </div>

                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-foreground">
                      Password *
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="password"
                        type="password"
                        value={userData.password}
                        onChange={(e) => {
                          setUserData(prev => ({ ...prev, password: e.target.value }));
                          setErrors(prev => ({ ...prev, password: undefined }));
                        }}
                        className={`pl-10 h-12 ${errors.password ? 'border-destructive' : 'border-border'} focus:ring-2 focus:ring-primary`}
                        placeholder="Enter password"
                      />
                    </div>
                    {errors.password && (
                      <p className="text-sm text-destructive">{errors.password}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                      Confirm Password *
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={userData.confirmPassword}
                        onChange={(e) => {
                          setUserData(prev => ({ ...prev, confirmPassword: e.target.value }));
                          setErrors(prev => ({ ...prev, confirmPassword: undefined }));
                        }}
                        className={`pl-10 h-12 ${errors.confirmPassword ? 'border-destructive' : 'border-border'} focus:ring-2 focus:ring-primary`}
                        placeholder="Confirm password"
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-sm text-destructive">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                {/* Station Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Station Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="stationName"
                  className="text-sm font-medium text-foreground"
                >
                  Station Name *
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 z-10" />
                  <input
                    id="stationName"
                    type="text"
                    value={userData.stationName}
                    onChange={(e) => {
                      setUserData((prev) => ({ ...prev, stationName: e.target.value }));
                      setErrors((prev) => ({ ...prev, stationName: undefined }));
                    }}
                    placeholder="Enter station name"
                    className={`pl-10 h-12 w-full rounded-md border ${
                      errors.stationName ? "border-destructive" : "border-border"
                    } focus:outline-none focus:ring-2 focus:ring-primary`}
                  />
                </div>
                {errors.stationName && (
                  <p className="text-sm text-destructive">{errors.stationName}</p>
                )}
              </div>

              {/* Station Code */}
              <div className="space-y-2">
                <Label
                  htmlFor="stationCode"
                  className="text-sm font-medium text-foreground"
                >
                  Station Code *
                </Label>
                
                <input
                  id="stationCode"
                  type="text"
                  value={userData.stationCode}
                  onChange={(e) => {
                    setUserData((prev) => ({ ...prev, stationCode: e.target.value }));
                    setErrors((prev) => ({ ...prev, stationCode: undefined }));
                  }}
                  placeholder="Enter station code"
                  className={`h-12 w-full rounded-md border ${
                    errors.stationCode ? "border-destructive" : "border-border"
                  } focus:outline-none focus:ring-2 focus:ring-primary`}
                />
                {errors.stationCode && (
                  <p className="text-sm text-destructive">{errors.stationCode}</p>
                )}
              </div>
             
            </div>


                {/* Error Status */}
                {status === 'error' && Object.keys(errors).length > 0 && (
                  <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-destructive" />
                    <p className="font-medium text-destructive">
                      Please correct the errors above and try again.
                    </p>
                  </div>
                )}

                {/* Submit Button */}
                <ProfessionalButton
                  type="submit"
                  variant="success"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Creating User...
                    </div>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      Add User
                    </>
                  )}
                </ProfessionalButton>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};