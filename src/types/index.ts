export interface Location {
  lat: number;
  lng: number;
  name: string;
}

export interface Report {
  id: number;
  title: string;
  location: string;
  coordinates: Location;
  date: string;
  type: 'Exploration' | 'Survey' | 'Investigation';
  status: 'Draft' | 'Generated' | 'Sent to Agency';
  screenshot?: string;
  metadata?: {
    zoom: number;
    timestamp: string;
    weather?: string;
  };
}

export interface Agent {
  id: number;
  name: string;
  type: string;
  contact: string;
  assignedReports: number[];
  status: 'Active' | 'Inactive';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  xp: number;
  unlocked: boolean;
  category: 'exploration' | 'voice' | 'reports' | 'social';
}

export interface UserStats {
  level: number;
  xp: number;
  nextLevelXp: number;
  locationsVisited: number;
  reportsGenerated: number;
  voiceCommandsUsed: number;
  achievements: Achievement[];
}

export interface Agency {
  id: number;
  name: string;
  category: string;
  contact: string;
  phone: string;
  reportsAssigned: number;
  reportsCompleted: number;
  status: 'Active' | 'High Priority' | 'Inactive';
  description: string;
  color: 'primary' | 'secondary' | 'success' | 'accent';
}

export interface VoiceCommand {
  command: string;
  description: string;
  category: 'navigation' | 'map' | 'reports' | 'general';
}