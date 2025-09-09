import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { Upload, Calendar as CalendarIcon, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from "@/lib/utils";

interface FileUploadData {
  stationName: string;
  weekFor: { from: Date | null; to: Date | null };
  fileType: string;
  file: File | null;
}

export const FileUpload: React.FC = () => {
  const [uploadData, setUploadData] = useState<FileUploadData>({
    stationName: '',
    weekFor: { from: null, to: null },
    fileType: '',
    file: null,
  });
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [calendarOpen, setCalendarOpen] = useState(false);

  const stations = [
    'Delhi North - DNH001',
    'Mumbai Central - MBC002', 
    'Kolkata East - KLE003',
    'Chennai South - CHS004',
    'Bangalore West - BLW005',
    'Hyderabad Grid - HYG006',
  ];

  const fileTypes = [
    'Meter Data .npc',
    'Load Data .csv',
    'Grid Analysis .xml',
    'Transmission Report .pdf',
  ];

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setUploadData(prev => ({ ...prev, file: files[0] }));
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploadData(prev => ({ ...prev, file: files[0] }));
    }
  };

  const simulateUpload = () => {
    setUploadStatus('uploading');
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadStatus('success');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!uploadData.stationName || !uploadData.weekFor.from || !uploadData.weekFor.to || !uploadData.fileType || !uploadData.file) {
      setUploadStatus('error');
      setTimeout(() => setUploadStatus('idle'), 3000);
      return;
    }
    
    simulateUpload();
  };

  const resetUpload = () => {
    setUploadStatus('idle');
    setUploadProgress(0);
    setUploadData({
      stationName: '',
      weekFor: { from: null, to: null },
      fileType: '',
      file: null,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="animate-slide-up">
        <Card className="shadow-elevated border-0 bg-gradient-card">
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-button">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-foreground">Upload Meter Data</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Submit your meter data files for processing and analysis
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Station Name */}
                <div className="space-y-2">
                  <Label htmlFor="station" className="text-sm font-medium text-foreground">
                    Station Name
                  </Label>
                  <Select value={uploadData.stationName} onValueChange={(value) => 
                    setUploadData(prev => ({ ...prev, stationName: value }))
                  }>
                    <SelectTrigger className="h-12 border-border focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Select a station" />
                    </SelectTrigger>
                    <SelectContent>
                      {stations.map((station) => (
                        <SelectItem key={station} value={station}>
                          {station}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* File Type */}
                <div className="space-y-2">
                  <Label htmlFor="filetype" className="text-sm font-medium text-foreground">
                    File Type
                  </Label>
                  <Select value={uploadData.fileType} onValueChange={(value) => 
                    setUploadData(prev => ({ ...prev, fileType: value }))
                  }>
                    <SelectTrigger className="h-12 border-border focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Select file type" />
                    </SelectTrigger>
                    <SelectContent>
                      {fileTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Week For Date Range */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Week For (Date Range)
                </Label>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <ProfessionalButton
                      variant="outline"
                      className={cn(
                        "w-full h-12 justify-start text-left font-normal",
                        !uploadData.weekFor.from && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {uploadData.weekFor.from && uploadData.weekFor.to ? (
                        `${format(uploadData.weekFor.from, "MMM dd")} - ${format(uploadData.weekFor.to, "MMM dd, yyyy")}`
                      ) : (
                        "Pick a date range"
                      )}
                    </ProfessionalButton>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="range"
                      selected={{
                        from: uploadData.weekFor.from || undefined,
                        to: uploadData.weekFor.to || undefined,
                      }}
                      onSelect={(range) => {
                        setUploadData(prev => ({
                          ...prev,
                          weekFor: { 
                            from: range?.from || null, 
                            to: range?.to || null 
                          }
                        }));
                        if (range?.from && range?.to) {
                          setCalendarOpen(false);
                        }
                      }}
                      numberOfMonths={2}
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-foreground">
                  Upload File
                </Label>
                <div
                  className={cn(
                    "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300",
                    isDragOver ? "border-primary bg-primary/5" : "border-border",
                    uploadData.file ? "border-success bg-success/5" : ""
                  )}
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                >
                  {uploadData.file ? (
                    <div className="flex items-center justify-center gap-3">
                      <FileText className="w-8 h-8 text-success" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">{uploadData.file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(uploadData.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <ProfessionalButton
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setUploadData(prev => ({ ...prev, file: null }))}
                        className="text-destructive hover:text-destructive"
                      >
                        <X className="w-4 h-4" />
                      </ProfessionalButton>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-medium text-foreground mb-2">
                        Drop your file here or click to browse
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Supports .npc, .csv, .xml, .pdf files up to 50MB
                      </p>
                      <Input
                        type="file"
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                        accept=".npc,.csv,.xml,.pdf"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 shadow-button border border-border bg-background hover:bg-accent hover:text-accent-foreground h-12 px-6 py-3 mt-4">
                          Browse Files
                        </div>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {/* Upload Progress */}
              {uploadStatus === 'uploading' && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-foreground">Uploading...</span>
                    <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                </div>
              )}

              {/* Status Messages */}
              {uploadStatus === 'success' && (
                <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/20 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <div className="flex-1">
                    <p className="font-medium text-success">Upload Successful!</p>
                    <p className="text-sm text-success/70">Your file has been processed and added to the system.</p>
                  </div>
                  <ProfessionalButton
                    type="button"
                    variant="success"
                    size="sm"
                    onClick={resetUpload}
                  >
                    Upload Another
                  </ProfessionalButton>
                </div>
              )}

              {uploadStatus === 'error' && (
                <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <p className="font-medium text-destructive">
                    Please fill in all required fields and select a file.
                  </p>
                </div>
              )}

              {/* Submit Button */}
              {uploadStatus !== 'success' && (
                <ProfessionalButton
                  type="submit"
                  variant="professional"
                  size="lg"
                  className="w-full"
                  disabled={uploadStatus === 'uploading'}
                >
                  {uploadStatus === 'uploading' ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Processing Upload...
                    </div>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Upload File
                    </>
                  )}
                </ProfessionalButton>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};