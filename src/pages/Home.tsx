import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Zap, Trophy, Target } from 'lucide-react';
import GameMap from '../components/GameMap';
import heroImage from '../assets/hero-gaming-map.jpg';

const Home = () => {
  const [userStats, setUserStats] = React.useState({
    locationsExplored: 0,
    reportsGenerated: 0,
    voiceCommands: 0,
    achievements: 0,
  });

  const stats = [
    { icon: MapPin, label: 'Locations Explored', value: userStats.locationsExplored.toString(), color: 'primary' },
    { icon: Trophy, label: 'Reports Generated', value: userStats.reportsGenerated.toString(), color: 'accent' },
    { icon: Zap, label: 'Voice Commands', value: userStats.voiceCommands.toString(), color: 'success' },
    { icon: Target, label: 'Achievements', value: userStats.achievements.toString(), color: 'secondary' },
  ];

  const handleLocationSelect = (lat: number, lng: number, name: string) => {
    console.log('Location selected:', { lat, lng, name });
    setUserStats(prev => ({
      ...prev,
      locationsExplored: prev.locationsExplored + 1
    }));
  };

  const handleReportGenerated = (report: any) => {
    console.log('Report generated:', report);
    setUserStats(prev => ({
      ...prev,
      reportsGenerated: prev.reportsGenerated + 1
    }));
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        className="gaming-card p-0 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div 
          className="relative h-64 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="max-w-2xl px-6">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Welcome to GeoGaming HQ
              </motion.h1>
              <motion.p 
                className="text-xl text-foreground/80 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Explore the world with voice commands, generate reports, and unlock achievements in this gamified geospatial experience!
              </motion.p>
              <motion.button
                className="gaming-button text-lg px-8 py-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Exploring
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="gaming-card text-center"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * index }}
          >
            <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-${stat.color} flex items-center justify-center glow-${stat.color}`}>
              <stat.icon className="w-6 h-6 text-background" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Interactive Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Interactive Gaming Map
          </h2>
          <p className="text-muted-foreground">
            Click on the map to add markers, or use voice commands like "zoom to Paris" or "show satellite view"
          </p>
        </div>
        <GameMap 
          onLocationSelect={handleLocationSelect} 
          onReportGenerated={handleReportGenerated}
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <h3 className="text-xl font-bold mb-4 text-primary">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="gaming-button-secondary p-4 text-left">
            <MapPin className="w-6 h-6 mb-2 text-secondary" />
            <h4 className="font-semibold mb-1">Generate Report</h4>
            <p className="text-sm text-muted-foreground">Create a PDF report of your current location</p>
          </button>
          <button className="gaming-button-secondary p-4 text-left">
            <Trophy className="w-6 h-6 mb-2 text-accent" />
            <h4 className="font-semibold mb-1">View Achievements</h4>
            <p className="text-sm text-muted-foreground">Check your progress and unlock new badges</p>
          </button>
          <button className="gaming-button-secondary p-4 text-left">
            <Zap className="w-6 h-6 mb-2 text-success" />
            <h4 className="font-semibold mb-1">Voice Commands</h4>
            <p className="text-sm text-muted-foreground">Learn available voice commands</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;