import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ProfessionalButton } from './professional-button';

interface ImageCaptchaProps {
  onCaptchaChange: (captcha: string) => void;
}

export const ImageCaptcha: React.FC<ImageCaptchaProps> = ({ onCaptchaChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [captchaText, setCaptchaText] = useState('');

  const generateCaptcha = () => {
    // Generate random string with letters and numbers
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptchaText(result);
    onCaptchaChange(result);
    return result;
  };

  const drawCaptcha = (text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas background with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#f8fafc');
    gradient.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add noise dots
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`;
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2,
        2
      );
    }

    // Draw distorted text
    ctx.font = 'bold 32px Arial, sans-serif';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const x = 20 + i * 25 + Math.random() * 10 - 5;
      const y = canvas.height / 2 + Math.random() * 10 - 5;
      
      // Random rotation for each character
      const angle = (Math.random() * 0.4 - 0.2);
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      // Random color for each character
      const colors = ['#1e40af', '#059669', '#dc2626', '#7c2d12', '#4338ca'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 1;
      
      ctx.fillText(char, 0, 0);
      ctx.strokeText(char, 0, 0);
      ctx.restore();
    }

    // Add some lines for additional distortion
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`;
      ctx.lineWidth = 2;
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
  };

  const refreshCaptcha = () => {
    const newCaptcha = generateCaptcha();
    drawCaptcha(newCaptcha);
  };

  useEffect(() => {
    const initialCaptcha = generateCaptcha();
    drawCaptcha(initialCaptcha);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="border border-border rounded-lg p-2 bg-background shadow-button">
        <canvas
          ref={canvasRef}
          width={160}
          height={60}
          className="block"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
      <ProfessionalButton
        type="button"
        variant="ghost"
        size="sm"
        onClick={refreshCaptcha}
        className="flex items-center gap-1 text-muted-foreground hover:text-primary"
      >
        <RefreshCw className="w-4 h-4" />
        <span className="text-xs">Refresh</span>
      </ProfessionalButton>
    </div>
  );
};