import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Send, CheckCircle, Clock, Users, Phone, Mail } from 'lucide-react';

const Agencies = () => {
  const [agencies] = useState([
    {
      id: 1,
      name: 'Department of Transportation',
      category: 'Infrastructure',
      contact: 'transport@gov.example',
      phone: '+1-555-0123',
      reportsAssigned: 5,
      reportsCompleted: 3,
      status: 'Active',
      description: 'Handles road maintenance, traffic management, and transportation infrastructure.',
      color: 'primary'
    },
    {
      id: 2,
      name: 'Environmental Protection Agency',
      category: 'Environment',
      contact: 'epa@gov.example',
      phone: '+1-555-0456',
      reportsAssigned: 8,
      reportsCompleted: 6,
      status: 'Active',
      description: 'Monitors environmental conditions, pollution, and natural resource management.',
      color: 'success'
    },
    {
      id: 3,
      name: 'Urban Planning Department',
      category: 'Development',
      contact: 'planning@city.example',
      phone: '+1-555-0789',
      reportsAssigned: 3,
      reportsCompleted: 2,
      status: 'Active',
      description: 'Manages city development, zoning, and infrastructure planning.',
      color: 'secondary'
    },
    {
      id: 4,
      name: 'Emergency Management',
      category: 'Safety',
      contact: 'emergency@gov.example',
      phone: '+1-555-0321',
      reportsAssigned: 2,
      reportsCompleted: 1,
      status: 'High Priority',
      description: 'Coordinates emergency response and disaster management.',
      color: 'accent'
    }
  ]);

  const [selectedAgency, setSelectedAgency] = useState<number | null>(null);

  const totalReports = agencies.reduce((sum, agency) => sum + agency.reportsAssigned, 0);
  const completedReports = agencies.reduce((sum, agency) => sum + agency.reportsCompleted, 0);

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
              Government Agencies
            </h1>
            <p className="text-muted-foreground">
              Connect with government agencies and send your reports for review and action
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{agencies.length}</div>
              <div className="text-sm text-muted-foreground">Active Agencies</div>
            </div>
          </div>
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
          <Building2 className="w-8 h-8 mx-auto mb-3 text-primary" />
          <h3 className="text-2xl font-bold text-primary mb-1">{agencies.length}</h3>
          <p className="text-sm text-muted-foreground">Partner Agencies</p>
        </div>
        <div className="gaming-card text-center">
          <Send className="w-8 h-8 mx-auto mb-3 text-accent" />
          <h3 className="text-2xl font-bold text-accent mb-1">{totalReports}</h3>
          <p className="text-sm text-muted-foreground">Reports Sent</p>
        </div>
        <div className="gaming-card text-center">
          <CheckCircle className="w-8 h-8 mx-auto mb-3 text-success" />
          <h3 className="text-2xl font-bold text-success mb-1">{completedReports}</h3>
          <p className="text-sm text-muted-foreground">Completed</p>
        </div>
        <div className="gaming-card text-center">
          <Clock className="w-8 h-8 mx-auto mb-3 text-secondary" />
          <h3 className="text-2xl font-bold text-secondary mb-1">{totalReports - completedReports}</h3>
          <p className="text-sm text-muted-foreground">In Progress</p>
        </div>
      </motion.div>

      {/* Agencies Grid */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {agencies.map((agency, index) => (
          <motion.div
            key={agency.id}
            className={`gaming-card cursor-pointer transition-all duration-300 ${
              selectedAgency === agency.id ? 'ring-2 ring-primary' : ''
            }`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedAgency(selectedAgency === agency.id ? null : agency.id)}
          >
            <div className="flex items-start space-x-4">
              <div className={`w-16 h-16 rounded-lg bg-${agency.color}/20 flex items-center justify-center flex-shrink-0`}>
                <Building2 className={`w-8 h-8 text-${agency.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-foreground truncate pr-2">{agency.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    agency.status === 'Active' ? 'bg-success/20 text-success' : 'bg-accent/20 text-accent'
                  }`}>
                    {agency.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{agency.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="text-center">
                    <div className={`text-lg font-bold text-${agency.color}`}>{agency.reportsAssigned}</div>
                    <div className="text-xs text-muted-foreground">Assigned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-success">{agency.reportsCompleted}</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                </div>

                {selectedAgency === agency.id && (
                  <motion.div
                    className="space-y-3 pt-3 border-t border-border"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{agency.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{agency.phone}</span>
                    </div>
                    <div className="flex space-x-2 pt-2">
                      <button className="gaming-button-secondary text-sm px-4 py-2 flex-1">
                        View Reports
                      </button>
                      <button className="gaming-button text-sm px-4 py-2 flex-1">
                        Send New Report
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Progress Overview */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h3 className="text-xl font-bold mb-4 text-primary">Agency Performance</h3>
        <div className="space-y-4">
          {agencies.map((agency) => {
            const completionRate = agency.reportsAssigned > 0 
              ? (agency.reportsCompleted / agency.reportsAssigned) * 100 
              : 0;
            
            return (
              <div key={agency.id} className="flex items-center space-x-4">
                <div className="w-32 text-sm font-medium truncate">{agency.name}</div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{agency.category}</span>
                    <span>{Math.round(completionRate)}% Complete</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-${agency.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${completionRate}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
                <div className="text-sm text-muted-foreground w-20 text-right">
                  {agency.reportsCompleted}/{agency.reportsAssigned}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <h3 className="text-xl font-bold mb-4 text-primary">Agency Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="gaming-button-secondary p-4 text-left">
            <Users className="w-6 h-6 mb-2 text-primary" />
            <h4 className="font-semibold mb-1">Add New Agency</h4>
            <p className="text-sm text-muted-foreground">Register a new government agency</p>
          </button>
          <button className="gaming-button-secondary p-4 text-left">
            <Send className="w-6 h-6 mb-2 text-accent" />
            <h4 className="font-semibold mb-1">Bulk Send Reports</h4>
            <p className="text-sm text-muted-foreground">Send multiple reports to agencies</p>
          </button>
          <button className="gaming-button-secondary p-4 text-left">
            <CheckCircle className="w-6 h-6 mb-2 text-success" />
            <h4 className="font-semibold mb-1">Track Progress</h4>
            <p className="text-sm text-muted-foreground">Monitor report status and feedback</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Agencies;