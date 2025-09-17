// import React, { useState,  useEffect,useCallback } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { ProfessionalButton } from "@/components/ui/professional-button";
// import { Calendar } from "@/components/ui/calendar";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Progress } from "@/components/ui/progress";
// import { Upload, Calendar as CalendarIcon, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
// import { format } from 'date-fns';
// import { cn } from "@/lib/utils";
// import { uploadFile,getMyStation } from "@/services/httpservice";
// import { startOfWeek, subWeeks, addDays } from "date-fns";

// interface FileUploadData {
//   stationName: string;
//   weekFor: { from: Date | null; to: Date | null };
//   fileType: string;
//   file: File | null;
// }



// export const FileUpload: React.FC = () => {
//   const [uploadData, setUploadData] = useState<FileUploadData>({
//     stationName: '',
//     weekFor: { from: null, to: null },
//     fileType: '',
//     file: null,
//   }); 
// function getPreviousWeekRange() {
//   const today = new Date();
//   // Go to last week's Monday
//   const from = startOfWeek(subWeeks(today, 1), { weekStartsOn: 1 }); 
//   // Add 6 days → Sunday
//   const to = addDays(from, 6);

//   return { from, to };
// }

 
//   const [isDragOver, setIsDragOver] = useState(false);
//   const [station, setStation] = useState("");
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [stationsList, setStationsList] = useState<string[]>([]);

//   useEffect(() => {
//   const fetchStation = async () => {
//     try {
//       const data = await getMyStation(); // your API call
//       console.log("Station API response:", data);

//       // Handle single object response
//       if (data.station_name) {
//         setStationsList([data.station_name]); // keep as array for Select component
//         setStation(data.station_name);        // set default selected value
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   fetchStation();
// }, []);
  

//   const fileTypes = [
//     'Meter Data (.npc)',
//     'DAT/MRI/RM3(Encrypted)',
//   ];

//   const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     setIsDragOver(false);
    
//     const files = e.dataTransfer.files;
//     if (files.length > 0) {
//       setUploadData(prev => ({ ...prev, file: files[0] }));
//     }
//   }, []);

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (files && files.length > 0) {
//       setUploadData(prev => ({ ...prev, file: files[0] }));
//     }
//   };

//   const simulateUpload = () => {
//     setUploadStatus('uploading');
//     setUploadProgress(0);
    
//     const interval = setInterval(() => {
//       setUploadProgress(prev => {
//         if (prev >= 100) {
//           clearInterval(interval);
//           setUploadStatus('success');
//           return 100;
//         }
//         return prev + 10;
//       });
//     }, 200);
//   };
//   useEffect(() => {
//   // Auto-set last week date range on first render
//   const { from, to } = getPreviousWeekRange();
//   setUploadData((prev) => ({
//     ...prev,
//     weekFor: { from, to },
//   }));
// }, []);

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();

//   if (!station || !uploadData.weekFor.from || !uploadData.weekFor.to || !uploadData.fileType || !uploadData.file) {
//     setUploadStatus("error");
//     setTimeout(() => setUploadStatus("idle"), 3000);
//     return;
//   }

//   try {
//     setUploadStatus("uploading");
//     setUploadProgress(30);

//     // format date range => 08-09-2025-14-09-2025
//     const dateRange = `${format(uploadData.weekFor.from, "dd-MM-yyyy")}-${format(
//       uploadData.weekFor.to,
//       "dd-MM-yyyy"
//     )}`;

//     // actual upload API call
//     const response = await uploadFile(
//       station, // from API
//       uploadData.fileType,
//       dateRange,
//       uploadData.file
//     );

//     console.log("Upload response:", response);

//     setUploadProgress(100);
//     setUploadStatus("success");
//   } catch (error) {
//     console.error("Upload failed:", error);
//     setUploadStatus("error");
//   }
// };

//   const resetUpload = () => {
//     setUploadStatus('idle');
//     setUploadProgress(0);
//     setUploadData({
//       stationName: '',
//       weekFor: { from: null, to: null },
//       fileType: '',
//       file: null,
//     });
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-6 space-y-6">
//       <div className="animate-slide-up">
//         <Card className="shadow-elevated border-0 bg-gradient-card">
//           <CardHeader className="pb-6">
//             <div className="flex items-center gap-3">
//               <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-button">
//                 <Upload className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <CardTitle className="text-2xl font-bold text-foreground">Upload Meter Data</CardTitle>
//                 <CardDescription className="text-muted-foreground">
//                   Submit your meter data files for processing and analysis
//                 </CardDescription>
//               </div>
//             </div>
//           </CardHeader>

//           <CardContent className="space-y-6">
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {/* Station Name */}
                
//                 <div className="space-y-2">
//                   <Label htmlFor="station" className="text-sm font-medium text-foreground">
//                     Station Name
//                   </Label>
//                     <div className="h-12 flex items-center px-3 border rounded-md bg-muted text-foreground">
//                       {station || "No station assigned"}
//                     </div>

//                 </div>

//                 {/* File Type */}
//                 <div className="space-y-2">
//                   <Label htmlFor="filetype" className="text-sm font-medium text-foreground">
//                     File Type
//                   </Label>
//                   <Select value={uploadData.fileType} onValueChange={(value) => 
//                     setUploadData(prev => ({ ...prev, fileType: value }))
//                   }>
//                     <SelectTrigger className="h-12 border-border focus:ring-2 focus:ring-primary">
//                       <SelectValue placeholder="Select file type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {fileTypes.map((type) => (
//                         <SelectItem key={type} value={type}>
//                           {type}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//                       <ProfessionalButton
//                       variant="outline"
//                       className="w-full h-12 justify-start text-left font-normal bg-muted text-foreground"
//                       onClick={(e) => e.preventDefault()} // block clicks
//                     >
//                       <CalendarIcon className="mr-2 h-4 w-4" />
//                       {uploadData.weekFor.from && uploadData.weekFor.to
//                         ? `${format(uploadData.weekFor.from, "dd-MM-yyyy")}-${format(uploadData.weekFor.to, "dd-MM-yyyy")}`
//                         : "Loading..."}
//                     </ProfessionalButton>


//               {/* File Upload */}
//               <div className="space-y-2">
//                 <Label className="text-sm font-medium text-foreground">
//                   Upload File
//                 </Label>
//                 <div
//                   className={cn(
//                     "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300",
//                     isDragOver ? "border-primary bg-primary/5" : "border-border",
//                     uploadData.file ? "border-success bg-success/5" : ""
//                   )}
//                   onDrop={handleDrop}
//                   onDragOver={(e) => {
//                     e.preventDefault();
//                     setIsDragOver(true);
//                   }}
//                   onDragLeave={() => setIsDragOver(false)}
//                 >
//                   {uploadData.file ? (
//                     <div className="flex items-center justify-center gap-3">
//                       <FileText className="w-8 h-8 text-success" />
//                       <div className="text-left">
//                         <p className="font-medium text-foreground">{uploadData.file.name}</p>
//                         <p className="text-sm text-muted-foreground">
//                           {(uploadData.file.size / 1024 / 1024).toFixed(2)} MB
//                         </p>
//                       </div>
//                       <ProfessionalButton
//                         type="button"
//                         variant="ghost"
//                         size="sm"
//                         onClick={() => setUploadData(prev => ({ ...prev, file: null }))}
//                         className="text-destructive hover:text-destructive"
//                       >
//                         <X className="w-4 h-4" />
//                       </ProfessionalButton>
//                     </div>
//                   ) : (
//                     <div>
//                       <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
//                       <p className="text-lg font-medium text-foreground mb-2">
//                         Drop your file here or click to browse
//                       </p>
//                       <p className="text-sm text-muted-foreground">
//                         Supports .npc, .csv, .xml, .pdf files up to 50MB
//                       </p>
//                       <Input
//                         type="file"
//                         onChange={handleFileSelect}
//                         className="hidden"
//                         id="file-upload"
//                         accept=".npc,.csv,.xml,.pdf"
//                       />
//                       <label htmlFor="file-upload" className="cursor-pointer">
//                         <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 shadow-button border border-border bg-background hover:bg-accent hover:text-accent-foreground h-12 px-6 py-3 mt-4">
//                           Browse Files
//                         </div>
//                       </label>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Upload Progress */}
//               {uploadStatus === 'uploading' && (
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm font-medium text-foreground">Uploading...</span>
//                     <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
//                   </div>
//                   <Progress value={uploadProgress} className="h-2" />
//                 </div>
//               )}

//               {/* Status Messages */}
//               {uploadStatus === 'success' && (
//                 <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/20 rounded-lg">
//                   <CheckCircle className="w-5 h-5 text-success" />
//                   <div className="flex-1">
//                     <p className="font-medium text-success">Upload Successful!</p>
//                     <p className="text-sm text-success/70">Your file has been processed and added to the system.</p>
//                   </div>
//                   <ProfessionalButton
//                     type="button"
//                     variant="success"
//                     size="sm"
//                     onClick={resetUpload}
//                   >
//                     Upload Another
//                   </ProfessionalButton>
//                 </div>
//               )}

//               {uploadStatus === 'error' && (
//                 <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
//                   <AlertCircle className="w-5 h-5 text-destructive" />
//                   <p className="font-medium text-destructive">
//                     Please fill in all required fields and select a file.
//                   </p>
//                 </div>
//               )}

//               {/* Submit Button */}
//               {uploadStatus !== 'success' && (
//                 <ProfessionalButton
//                   type="submit"
//                   variant="professional"
//                   size="lg"
//                   className="w-full"
//                   disabled={uploadStatus === 'uploading'}
//                 >
//                   {uploadStatus === 'uploading' ? (
//                     <div className="flex items-center gap-2">
//                       <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
//                       Processing Upload...
//                     </div>
//                   ) : (
//                     <>
//                       <Upload className="w-4 h-4" />
//                       Upload File
//                     </>
//                   )}
//                 </ProfessionalButton>
//               )}
//             </form>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };


import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProfessionalButton } from "@/components/ui/professional-button";
import { Progress } from "@/components/ui/progress";
import { Upload, Calendar as CalendarIcon, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { format, startOfWeek, subWeeks, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { uploadFile, getMyStation } from "@/services/httpservice";

interface FileUploadData {
  //stationName: string;
  stationName: string;         // Display name in the dropdown
  stationCode: string;         // Actual code to send to API
  weekFor: { from: Date | null; to: Date | null };
  fileType: string;
  file: File | null;
}

interface FileUploadProps {
  userRole: "admin" | "basic_user";
  //userStation?: string; // only for basic users
  userStation?: { name: string; code: string };
}

export const FileUpload: React.FC<FileUploadProps> = ({ userRole, userStation }) => {
  const [uploadData, setUploadData] = useState<FileUploadData>({
    //stationName: userRole === "basic_user" ? userStation || "" : "",
    stationName: userRole === "basic_user" ? userStation?.name || "" : "",
  stationCode: userRole === "basic_user" ? userStation?.code || "" : "",
    
    weekFor: { from: null, to: null },
    fileType: "",
    file: null,
  });
  type StationOption = { name: string; code: string };

const [stationsList, setStationsList] = useState<StationOption[]>([]);

  //const [stationsList, setStationsList] = useState<string[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const fileTypes = [
    'Meter Data (.npc)',
    'DAT/MRI/RM3(Encrypted)',
  ];

  // Fetch stations for admin
  // useEffect(() => {
  //   const fetchStations = async () => {
  //     try {
  //       const data = await getMyStation();
  //       if (userRole === "admin") {
  //         const stations = Array.isArray(data) ? data.map(s => s.station_name) : [data.station_name];
  //         setStationsList(stations);
  //       } else if (userRole === "basic_user" && data.station_name) {
  //         setUploadData(prev => ({ ...prev, stationName: data.station_name }));
  //       }
  //     } catch (err) {
  //       console.error("Failed to fetch stations:", err);
  //     }
  //   };

  //   fetchStations();
  // }, [userRole]);

  useEffect(() => {
  const fetchStations = async () => {
    try {
      const data = await getMyStation();

      if (userRole === "admin") {
        // Make sure we always end up with an array of objects: {name, code}
        const stations = Array.isArray(data)
          ? data.map(s => ({
              name: s.station_name,
              code: s.station_code,
            }))
          : [{
              name: data.station_name,
              code: data.station_code,
            }];

        setStationsList(stations);

      } else if (userRole === "basic_user" && data.station_name) {
        setUploadData(prev => ({
          ...prev,
          stationName: data.station_name,
          // optional: also keep code if you need it
          stationCode: data.station_code,
        }));
      }
    } catch (err) {
      console.error("Failed to fetch stations:", err);
    }
  };

  fetchStations();
}, [userRole]);


  // Auto-set previous week range
  useEffect(() => {
    const today = new Date();
    const from = startOfWeek(subWeeks(today, 1), { weekStartsOn: 1 });
    const to = addDays(from, 6);
    setUploadData(prev => ({ ...prev, weekFor: { from, to } }));
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      setUploadData(prev => ({ ...prev, file: e.dataTransfer.files[0] }));
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadData(prev => ({ ...prev, file: e.target.files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const stationToUpload = uploadData.stationName;

    if (!stationToUpload || !uploadData.weekFor.from || !uploadData.weekFor.to || !uploadData.fileType || !uploadData.file) {
      setUploadStatus("error");
      setTimeout(() => setUploadStatus("idle"), 3000);
      return;
    }

    try {
      setUploadStatus("uploading");
      setUploadProgress(30);

      const dateRange = `${format(uploadData.weekFor.from, "dd-MM-yyyy")}-${format(uploadData.weekFor.to, "dd-MM-yyyy")}`;
      await uploadFile(stationToUpload, uploadData.fileType, dateRange, uploadData.file);

      setUploadProgress(100);
      setUploadStatus("success");
    } catch (err) {
      console.error(err);
      setUploadStatus("error");
    }
  };

  const resetUpload = () => {
    setUploadStatus('idle');
    setUploadProgress(0);
    setUploadData(prev => ({
      ...prev,
      file: null,
      fileType: '',
    }));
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
                  <Label>Station Name</Label>
                  {userRole === "admin" ? (
                    // <Select value={uploadData.stationName} onValueChange={val => setUploadData(prev => ({ ...prev, stationName: val }))}>
                      <Select value={uploadData.stationCode} onValueChange={(code) => { const st = stationsList.find(s => s.code === code);setUploadData(prev => ({...prev,stationCode: code,stationName: st ? st.name : ""}));
  }}
  >
                      <SelectTrigger className="h-12 border-border focus:ring-2 focus:ring-primary">
                        <SelectValue placeholder="Select station" />
                      </SelectTrigger>
                      <SelectContent>
                        {stationsList.map(st => (
                          // <SelectItem key={st} value={st}>{st}</SelectItem>
                           <SelectItem key={st.code} value={st.code}>{st.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="h-12 flex items-center px-3 border rounded-md bg-muted text-foreground">
                      {uploadData.stationName || "No station assigned"}
                    </div>
                  )}
                </div>

                {/* File Type */}
                <div className="space-y-2">
                  <Label>File Type</Label>
                  <Select value={uploadData.fileType} onValueChange={val => setUploadData(prev => ({ ...prev, fileType: val }))}>
                    <SelectTrigger className="h-12 border-border focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder="Select file type" />
                    </SelectTrigger>
                    <SelectContent>
                      {fileTypes.map(ft => (
                        <SelectItem key={ft} value={ft}>{ft}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Week Range */}
              <ProfessionalButton variant="outline" className="w-full h-12 justify-start text-left font-normal bg-muted text-foreground" onClick={e => e.preventDefault()}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {uploadData.weekFor.from && uploadData.weekFor.to
                  ? `${format(uploadData.weekFor.from, "dd-MM-yyyy")}-${format(uploadData.weekFor.to, "dd-MM-yyyy")}`
                  : "Loading..."}
              </ProfessionalButton>

              {/* File Upload */}
              <div className="space-y-2">
                <Label>Upload File</Label>
                <div
                  className={cn(
                    "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300",
                    isDragOver ? "border-primary bg-primary/5" : "border-border",
                    uploadData.file ? "border-success bg-success/5" : ""
                  )}
                  onDrop={handleDrop}
                  onDragOver={e => { e.preventDefault(); setIsDragOver(true); }}
                  onDragLeave={() => setIsDragOver(false)}
                >
                  {uploadData.file ? (
                    <div className="flex items-center justify-center gap-3">
                      <FileText className="w-8 h-8 text-success" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">{uploadData.file.name}</p>
                        <p className="text-sm text-muted-foreground">{(uploadData.file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <ProfessionalButton type="button" variant="ghost" size="sm" onClick={resetUpload} className="text-destructive hover:text-destructive">
                        <X className="w-4 h-4" />
                      </ProfessionalButton>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg font-medium text-foreground mb-2">Drop your file here or click to browse</p>
                      <p className="text-sm text-muted-foreground">Supports .npc, .csv, .xml, .pdf files up to 50MB</p>
                      <Input type="file" onChange={handleFileSelect} className="hidden" id="file-upload" accept=".npc,.csv,.xml,.pdf"/>
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <div className="inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium shadow-button border border-border bg-background hover:bg-accent hover:text-accent-foreground h-12 px-6 py-3 mt-4">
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
                  <ProfessionalButton type="button" variant="success" size="sm" onClick={resetUpload}>Upload Another</ProfessionalButton>
                </div>
              )}

              {uploadStatus === 'error' && (
                <div className="flex items-center gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  <p className="font-medium text-destructive">Please fill in all required fields and select a file.</p>
                </div>
              )}

              {/* Submit Button */}
              {uploadStatus !== 'success' && (
                <ProfessionalButton type="submit" variant="professional" size="lg" className="w-full" disabled={uploadStatus === 'uploading'}>
                  {uploadStatus === 'uploading' ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Processing Upload...
                    </div>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" /> Upload File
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
