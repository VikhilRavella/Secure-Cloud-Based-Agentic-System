import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Camera, Download, Send } from 'lucide-react';
import { Report } from '../types';
import { useApp } from '../contexts/AppContext';

interface ReportModalProps {
  report: Report | null;
  isOpen: boolean;
  onClose: () => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ report, isOpen, onClose }) => {
  const { agents, sendReportToAgent } = useApp();

  if (!report) return null;

  const handleSendToAgent = (agentId: number) => {
    sendReportToAgent(report.id, agentId);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative gaming-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-primary">{report.title}</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Location</span>
                  </div>
                  <p className="font-medium">{report.location}</p>
                  <p className="text-sm text-muted-foreground font-mono">
                    {report.coordinates.lat.toFixed(6)}, {report.coordinates.lng.toFixed(6)}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Generated</span>
                  </div>
                  <p className="font-medium">{report.date}</p>
                  <p className="text-sm text-muted-foreground">{report.type}</p>
                </div>
              </div>

              {/* Screenshot */}
              {report.screenshot && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Camera className="w-4 h-4" />
                    <span className="text-sm">Map Screenshot</span>
                  </div>
                  <div className="gaming-card p-0 overflow-hidden">
                    <img 
                      src={report.screenshot} 
                      alt="Report screenshot"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Metadata */}
              {report.metadata && (
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">Technical Details</h3>
                  <div className="gaming-card p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Zoom Level:</span>
                      <span className="font-medium">{report.metadata.zoom}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Timestamp:</span>
                      <span className="font-medium text-xs">
                        {new Date(report.metadata.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Status */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Status</h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    report.status === 'Generated' ? 'bg-success/20 text-success' :
                    report.status === 'Sent to Agency' ? 'bg-accent/20 text-accent' :
                    'bg-muted/20 text-muted-foreground'
                  }`}>
                    {report.status}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Actions</h3>
                
                <div className="flex flex-wrap gap-2">
                  <button className="gaming-button-secondary flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                  
                  <button className="gaming-button-secondary flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>View on Map</span>
                  </button>
                </div>

                {/* Send to Agent */}
                {report.status !== 'Sent to Agency' && (
                  <div className="space-y-2">
                    <h4 className="font-medium">Send to Agency</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {agents.map(agent => (
                        <button
                          key={agent.id}
                          onClick={() => handleSendToAgent(agent.id)}
                          className="gaming-button-secondary p-3 text-left flex items-center justify-between"
                        >
                          <div>
                            <p className="font-medium">{agent.name}</p>
                            <p className="text-sm text-muted-foreground">{agent.type}</p>
                          </div>
                          <Send className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReportModal;