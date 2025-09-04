import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Phone, 
  Mail, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Send,
  Eye,
  Trash2
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';
import AddAgentModal from '../components/AddAgentModal';
import { Agent } from '../types';

const Agencies = () => {
  const { agents, reports } = useApp();  
  const { toast } = useToast();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleContactAgent = (agent: Agent) => {
    toast({
      title: "Contact Initiated",
      description: `Opening email client for ${agent.name}`,
    });
    window.location.href = `mailto:${agent.contact}`;
  };

  const handleViewReports = (agentId: number) => {
    const assignedReports = reports.filter(report => 
      agents.find(agent => agent.id === agentId)?.assignedReports.includes(report.id)
    );
    
    toast({
      title: "Agent Reports",
      description: `${assignedReports.length} reports assigned to this agent`,
    });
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
              Government Agencies
            </h1>
            <p className="text-muted-foreground">
              Connect with government agencies and send your reports for review and action
            </p>
          </div>
          <motion.button
            onClick={() => setIsAddModalOpen(true)}
            className="gaming-button flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus className="w-5 h-5" />
            <span>Add Agency</span>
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
          <Building2 className="w-8 h-8 mx-auto mb-3 text-primary" />
          <h3 className="text-2xl font-bold text-primary mb-1">{agents.length}</h3>
          <p className="text-sm text-muted-foreground">Total Agencies</p>
        </div>
        <div className="gaming-card text-center">
          <Users className="w-8 h-8 mx-auto mb-3 text-success" />
          <h3 className="text-2xl font-bold text-success mb-1">
            {agents.filter(a => a.status === 'Active').length}
          </h3>
          <p className="text-sm text-muted-foreground">Active Agencies</p>
        </div>
        <div className="gaming-card text-center">
          <CheckCircle className="w-8 h-8 mx-auto mb-3 text-accent" />
          <h3 className="text-2xl font-bold text-accent mb-1">
            {agents.reduce((total, agent) => total + agent.assignedReports.length, 0)}
          </h3>
          <p className="text-sm text-muted-foreground">Reports Assigned</p>
        </div>
        <div className="gaming-card text-center">
          <AlertCircle className="w-8 h-8 mx-auto mb-3 text-secondary" />
          <h3 className="text-2xl font-bold text-secondary mb-1">
            {reports.filter(r => r.status === 'Sent to Agency').length}
          </h3>
          <p className="text-sm text-muted-foreground">Reports Completed</p>
        </div>
      </motion.div>

      {/* Agencies List */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-xl font-bold text-primary">Government Agencies</h2>
        {agents.map((agent, index) => (
          <motion.div
            key={agent.id}
            className="gaming-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">{agent.name}</h3>
                  <p className="text-muted-foreground mb-2">{agent.type}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      <span>{agent.contact}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  agent.status === 'Active' ? 'bg-success/20 text-success' :
                  'bg-muted/20 text-muted-foreground'
                }`}>
                  {agent.status}
                </span>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewReports(agent.id)}
                    className="p-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                    title="View Reports"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleContactAgent(agent)}
                    className="p-2 rounded-lg bg-secondary/20 text-secondary hover:bg-secondary/30 transition-colors"
                    title="Contact Agency"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Agency Stats */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Reports Assigned:</span>
                  <span className="ml-2 font-medium text-accent">{agent.assignedReports.length}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Response Rate:</span>
                  <span className="ml-2 font-medium text-success">
                    {agent.assignedReports.length > 0 ? '95%' : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Add Agent Modal */}
      <AddAgentModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default Agencies;