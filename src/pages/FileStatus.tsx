import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, CheckCircle } from "lucide-react";

const FileStatus = () => {
  const [selectedState, setSelectedState] = useState('');
  const [selectedDateRange, setSelectedDateRange] = useState('');
  const [selectedFileType, setSelectedFileType] = useState('');

  // Sample data
  const sampleData = [
    {
      sno: 1,
      userName: "ADMIN_RAGULAPADU",
      station: "RAGULAPADU",
      fileStatus: "success",
      uploadDate: "2024-01-15 10:30:25"
    },
    {
      sno: 2,
      userName: "ADMIN_SULURPET",
      station: "SULURPET",
      fileStatus: "success",
      uploadDate: "2024-01-15 11:15:42"
    },
    {
      sno: 3,
      userName: "ADMIN_UPPERSILERU",
      station: "UPPER SILERU",
      fileStatus: "success",
      uploadDate: "2024-01-15 09:45:18"
    },
    {
      sno: 4,
      userName: "ADMIN_MACHKUND",
      station: "MACHKUND",
      fileStatus: "success",
      uploadDate: "2024-01-15 14:20:35"
    },
    {
      sno: 5,
      userName: "ADMIN_BALIMELA",
      station: "BALIMELA",
      fileStatus: "success",
      uploadDate: "2024-01-15 08:55:12"
    },
    {
      sno: 6,
      userName: "ADMIN_DONKARAI",
      station: "DONKARAI",
      fileStatus: "success",
      uploadDate: "2024-01-15 16:40:28"
    },
    {
      sno: 7,
      userName: "ADMIN_PRAKASAM",
      station: "PRAKASAM BARRAGE",
      fileStatus: "success",
      uploadDate: "2024-01-15 12:25:55"
    },
    {
      sno: 8,
      userName: "ADMIN_NAGARJUNA",
      station: "NAGARJUNA SAGAR",
      fileStatus: "success",
      uploadDate: "2024-01-15 15:10:40"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-primary text-white p-6 rounded-lg shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                METER DATA UPLOAD MONITORING SYSTEM
              </h1>
              <p className="text-primary-foreground/80 mt-2">
                Ownerwise File Upload Status Dashboard
              </p>
            </div>
            <Link to="/login">
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Login
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-xl">Filter Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">State</label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="andhra-pradesh">Andhra Pradesh</SelectItem>
                    <SelectItem value="telangana">Telangana</SelectItem>
                    <SelectItem value="odisha">Odisha</SelectItem>
                    <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Date Range</label>
                <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Date Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="yesterday">Yesterday</SelectItem>
                    <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">File Type</label>
                <Select value={selectedFileType} onValueChange={setSelectedFileType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select File Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="meter-data">Meter Data</SelectItem>
                    <SelectItem value="consumption-data">Consumption Data</SelectItem>
                    <SelectItem value="billing-data">Billing Data</SelectItem>
                    <SelectItem value="maintenance-data">Maintenance Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-primary hover:bg-primary/90 text-white">
                Get Status
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Status Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-xl">File Upload Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">SNO</TableHead>
                    <TableHead className="font-semibold">USER NAME</TableHead>
                    <TableHead className="font-semibold">STATION</TableHead>
                    <TableHead className="font-semibold">FILE STATUS</TableHead>
                    <TableHead className="font-semibold">UPLOAD DATE</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleData.map((row) => (
                    <TableRow key={row.sno} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{row.sno}</TableCell>
                      <TableCell className="font-medium text-primary">
                        {row.userName}
                      </TableCell>
                      <TableCell className="font-medium">
                        {row.station}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-green-600 font-medium">Success</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {row.uploadDate}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Summary */}
            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{sampleData.length}</div>
                  <div className="text-sm text-muted-foreground">Total Files</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{sampleData.length}</div>
                  <div className="text-sm text-muted-foreground">Successful Uploads</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">0</div>
                  <div className="text-sm text-muted-foreground">Failed Uploads</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FileStatus;