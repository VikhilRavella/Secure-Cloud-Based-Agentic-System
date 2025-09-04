import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Report, Agent, Location } from '../types';

interface AppContextType {
  reports: Report[];
  agents: Agent[];
  addReport: (report: Report) => void;
  addAgent: (agent: Agent) => void;
  updateReport: (id: number, updates: Partial<Report>) => void;
  sendReportToAgent: (reportId: number, agentId: number) => void;
  deleteReport: (id: number) => void;
  userStats: {
    xp: number;
    level: number;
    reportsGenerated: number;
    locationsExplored: number;
    voiceCommandsUsed: number;
    agencyInteractions: number;
  };
  updateStats: (field: keyof AppContextType['userStats'], increment?: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [reports, setReports] = useState<Report[]>([
    {
      id: 1,
      title: 'Central Park Exploration',
      location: 'New York, NY',
      coordinates: { lat: 40.7829, lng: -73.9654, name: 'Central Park' },
      date: '2024-01-15',
      type: 'Exploration',
      status: 'Generated',
      screenshot: '',
      metadata: {
        zoom: 15,
        timestamp: '2024-01-15T10:30:00Z'
      }
    },
    {
      id: 2,
      title: 'Golden Gate Bridge Survey',
      location: 'San Francisco, CA',
      coordinates: { lat: 37.8199, lng: -122.4783, name: 'Golden Gate Bridge' },
      date: '2024-01-10',
      type: 'Survey',
      status: 'Sent to Agency',
      screenshot: '',
      metadata: {
        zoom: 12,
        timestamp: '2024-01-10T14:20:00Z'
      }
    }
  ]);

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 1,
      name: 'Department of Transportation',
      type: 'Infrastructure',
      contact: 'contact@dot.gov',
      assignedReports: [],
      status: 'Active'
    },
    {
      id: 2,
      name: 'Environmental Protection Agency',
      type: 'Environmental',
      contact: 'info@epa.gov',
      assignedReports: [],
      status: 'Active'
    },
    {
      id: 3,
      name: 'Urban Planning Department',
      type: 'Planning',
      contact: 'planning@city.gov',
      assignedReports: [],
      status: 'Active'
    }
  ]);

  const [userStats, setUserStats] = useState({
    xp: 1250,
    level: 5,
    reportsGenerated: 8,
    locationsExplored: 15,
    voiceCommandsUsed: 23,
    agencyInteractions: 4
  });

  const addReport = (report: Report) => {
    setReports(prev => [report, ...prev]);
    updateStats('reportsGenerated');
  };

  const addAgent = (agent: Agent) => {
    setAgents(prev => [...prev, agent]);
  };

  const updateReport = (id: number, updates: Partial<Report>) => {
    setReports(prev => prev.map(report => 
      report.id === id ? { ...report, ...updates } : report
    ));
  };

  const sendReportToAgent = (reportId: number, agentId: number) => {
    updateReport(reportId, { status: 'Sent to Agency' });
    setAgents(prev => prev.map(agent =>
      agent.id === agentId 
        ? { ...agent, assignedReports: [...agent.assignedReports, reportId] }
        : agent
    ));
    updateStats('agencyInteractions');
  };

  const deleteReport = (id: number) => {
    setReports(prev => prev.filter(report => report.id !== id));
  };

  const updateStats = (field: keyof typeof userStats, increment: number = 1) => {
    setUserStats(prev => {
      const newValue = prev[field] + increment;
      const newXp = field === 'xp' ? newValue : prev.xp + (increment * 10);
      const newLevel = Math.floor(newXp / 250) + 1;
      
      return {
        ...prev,
        [field]: newValue,
        xp: newXp,
        level: newLevel
      };
    });
  };

  return (
    <AppContext.Provider value={{
      reports,
      agents,
      addReport,
      addAgent,
      updateReport,
      sendReportToAgent,
      deleteReport,
      userStats,
      updateStats
    }}>
      {children}
    </AppContext.Provider>
  );
};