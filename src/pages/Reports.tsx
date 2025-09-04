import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, MapPin, Calendar, Camera, Plus, Trash2, Eye } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';
import ReportModal from '../components/ReportModal';
import { Report } from '../types';

const Reports = () => {
  const { reports, deleteReport, userStats } = useApp();
  const { toast } = useToast();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (report: Report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const handleDeleteReport = (reportId: number) => {
    deleteReport(reportId);
    toast({
      title: "Report Deleted",
      description: "The report has been successfully deleted.",
    });
  };

  const handleExportAll = () => {
    toast({
      title: "Export Started",
      description: "All reports are being prepared for download.",
    });
    // Implement actual export functionality
  };

  const handleBatchScreenshots = () => {
    toast({
      title: "Batch Screenshots",
      description: "Starting batch screenshot generation...",
    });
    // Implement batch screenshot functionality
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              My Reports
            </h1>
            <p className="text-muted-foreground">
              Manage your generated location reports and share them with agencies
            </p>
          </div>
          <motion.button
            onClick={() => window.location.href = '/home'}
            className="gaming-button flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="w-5 h-5" />
            <span>Generate New Report</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="gaming-card text-center">
          <FileText className="w-8 h-8 mx-auto mb-3 text-primary" />
          <h3 className="text-2xl font-bold text-primary mb-1">{reports.length}</h3>
          <p className="text-sm text-muted-foreground">Total Reports</p>
        </div>
        <div className="gaming-card text-center">
          <Camera className="w-8 h-8 mx-auto mb-3 text-success" />
          <h3 className="text-2xl font-bold text-success mb-1">
            {reports.filter(r => r.status === 'Generated').length}
          </h3>
          <p className="text-sm text-muted-foreground">With Screenshots</p>
        </div>
        <div className="gaming-card text-center">
          <Download className="w-8 h-8 mx-auto mb-3 text-accent" />
          <h3 className="text-2xl font-bold text-accent mb-1">
            {reports.filter(r => r.status === 'Sent to Agency').length}
          </h3>
          <p className="text-sm text-muted-foreground">Sent to Agencies</p>
        </div>
        <div className="gaming-card text-center">
          <MapPin className="w-8 h-8 mx-auto mb-3 text-secondary" />
          <h3 className="text-2xl font-bold text-secondary mb-1">
            {new Set(reports.map(r => r.location)).size}
          </h3>
          <p className="text-sm text-muted-foreground">Unique Locations</p>
        </div>
      </motion.div>

      {/* Reports List */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-xl font-bold text-primary">Report History</h2>
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            className="gaming-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{report.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{report.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{report.date}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  report.status === 'Generated' ? 'bg-success/20 text-success' :
                  report.status === 'Sent to Agency' ? 'bg-accent/20 text-accent' :
                  'bg-muted/20 text-muted-foreground'
                }`}>
                  {report.status}
                </span>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewDetails(report)}
                    className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-2 rounded-lg bg-success/20 text-success hover:bg-success/30 transition-colors"
                    title="Download Report"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-2 rounded-lg bg-secondary/20 text-secondary hover:bg-secondary/30 transition-colors"
                    title="View on Map"
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteReport(report.id)}
                    className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                    title="Delete Report"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Report Details */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Type:</span>
                  <span className="ml-2 font-medium">{report.type}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Coordinates:</span>
                  <span className="ml-2 font-mono text-xs">
                    {report.coordinates.lat.toFixed(4)}, {report.coordinates.lng.toFixed(4)}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewDetails(report)}
                    className="gaming-button-secondary text-sm px-4 py-2"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => handleViewDetails(report)}
                    className="gaming-button text-sm px-4 py-2"
                  >
                    Send to Agency
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h3 className="text-xl font-bold mb-4 text-primary">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => window.location.href = '/home'}
            className="gaming-button-secondary p-4 text-left"
          >
            <FileText className="w-6 h-6 mb-2 text-primary" />
            <h4 className="font-semibold mb-1">Generate Report from Map</h4>
            <p className="text-sm text-muted-foreground">Create a new report from current map view</p>
          </button>
          <button 
            onClick={handleExportAll}
            className="gaming-button-secondary p-4 text-left"
          >
            <Download className="w-6 h-6 mb-2 text-success" />
            <h4 className="font-semibold mb-1">Export All Reports</h4>
            <p className="text-sm text-muted-foreground">Download all reports as ZIP file</p>
          </button>
          <button 
            onClick={handleBatchScreenshots}
            className="gaming-button-secondary p-4 text-left"
          >
            <Camera className="w-6 h-6 mb-2 text-accent" />
            <h4 className="font-semibold mb-1">Batch Screenshots</h4>
            <p className="text-sm text-muted-foreground">Generate screenshots for multiple locations</p>
          </button>
        </div>
      </motion.div>

      {/* Report Modal */}
      <ReportModal 
        report={selectedReport}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedReport(null);
        }}
      />
    </div>
  );
};

export default Reports;