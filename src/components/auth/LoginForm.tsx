
import React, { useState  } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { ImageCaptcha } from "@/components/ui/ImageCaptcha";
import { Eye, EyeOff, Shield, User, Lock } from "lucide-react";
import {login ,getMyStation} from '../../services/httpservice'
import axios from 'axios';


interface LoginFormProps {
  // onLogin: (credentials: { username: string; password: string; captcha: string }) => void;
  onLogin: (accessToken: string, refreshToken: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (captchaInput !== captchaAnswer.toUpperCase()) {
    alert('Incorrect captcha. Please try again.');
    setCaptchaInput('');
    return;
  }
   try {
    setIsLoading(true);
    const { access, refresh } = await login(username, password);
    // onLogin(access,refresh )
   

    console.log("Login successful ✅");
    const stationData = await getMyStation();
    console.log("Station data:", stationData)
    console.log("Access Token:", access);
    console.log("Refresh Token:", refresh);
   
  
  } catch (error: any) {
    if (error.response?.status === 401) {
      alert("Invalid username or password.");
    } else {
      alert("Something went wrong. Try again.");
    }
  } finally {
    setIsLoading(false);
  }
 

};

 


  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <Card className="shadow-elevated border-0 bg-gradient-card">
          <CardHeader className="text-center space-y-4 pb-6">
            <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-card">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-foreground">Meter Data Processing</CardTitle>
              <CardDescription className="text-muted-foreground mt-2">
                Meter Data Upload Monitoring System
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium text-foreground">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 h-12 border-border focus:ring-2 focus:ring-primary"
                    placeholder="Enter your username"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 border-border focus:ring-2 focus:ring-primary"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="captcha" className="text-sm font-medium text-foreground">
                  Security Verification
                </Label>
            
                 <ImageCaptcha onCaptchaChange={setCaptchaAnswer} />
                <Input
                  id="captcha"
                  type="text"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                  className="h-12 border-border focus:ring-2 focus:ring-primary"
                  placeholder="Enter the code shown above"
                  maxLength={5}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Enter the 5-character code from the image above
                </p>
              </div>

              <ProfessionalButton 
                type="submit" 
                variant="professional" 
                size="lg" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Signing In...
                  </div>
                ) : (
                  'Sign In'
                )}
              </ProfessionalButton>
            </form>

            <div className="text-center pt-4">
              <Link 
                to="/file-status" 
                className="text-sm text-primary hover:underline font-medium"
              >
                Click here to View Ownerwise File Upload Status
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-border">
              <button className="text-sm text-primary hover:underline">
                Forgot Password?
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary">
                Need Help?
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};