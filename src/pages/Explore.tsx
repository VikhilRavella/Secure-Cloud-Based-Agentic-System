import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Star, MapPin, Zap, Search, Globe, Mic, Camera } from 'lucide-react';
import GameMap from '../components/GameMap';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);

  const discoveries = [
    { name: 'Times Square', type: 'Landmark', xp: 250, discovered: true },
    { name: 'Central Park', type: 'Park', xp: 200, discovered: true },
    { name: 'Brooklyn Bridge', type: 'Bridge', xp: 300, discovered: false },
    { name: 'Statue of Liberty', type: 'Monument', xp: 500, discovered: false },
  ];

  const challenges = [
    {
      id: 1,
      title: 'Voice Explorer',
      description: 'Use voice commands to navigate to 5 different cities',
      progress: 2,
      target: 5,
      xp: 750,
      type: 'Voice'
    },
    {
      id: 2,
      title: 'Screenshot Master',
      description: 'Generate 10 location reports with screenshots',
      progress: 3,
      target: 10,
      xp: 1000,
      type: 'Reports'
    },
    {
      id: 3,
      title: 'Globe Trotter',
      description: 'Visit landmarks on every continent',
      progress: 1,
      target: 7,
      xp: 2000,
      type: 'Discovery'
    }
  ];

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setSearchTerm(result);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Explore the World
            </h1>
            <p className="text-muted-foreground">
              Discover new locations, complete challenges, and unlock achievements through voice-powered exploration
            </p>
          </div>
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center gaming-pulse">
            <Compass className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for any location worldwide..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <motion.button
              onClick={handleVoiceSearch}
              className={`px-4 py-3 rounded-lg transition-all duration-300 ${
                isListening 
                  ? 'gaming-button gaming-pulse' 
                  : 'gaming-button-secondary'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mic className="w-5 h-5" />
            </motion.button>
            <button className="gaming-button px-6 py-3">
              <Globe className="w-5 h-5 mr-2" />
              Explore
            </button>
          </div>
        </div>
      </motion.div>

      {/* Exploration Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="gaming-card text-center">
          <MapPin className="w-8 h-8 mx-auto mb-3 text-primary" />
          <h3 className="text-2xl font-bold text-primary mb-1">
            {discoveries.filter(d => d.discovered).length}
          </h3>
          <p className="text-sm text-muted-foreground">Locations Discovered</p>
        </div>
        <div className="gaming-card text-center">
          <Star className="w-8 h-8 mx-auto mb-3 text-accent" />
          <h3 className="text-2xl font-bold text-accent mb-1">
            {discoveries.reduce((sum, d) => sum + (d.discovered ? d.xp : 0), 0)}
          </h3>
          <p className="text-sm text-muted-foreground">XP Earned</p>
        </div>
        <div className="gaming-card text-center">
          <Zap className="w-8 h-8 mx-auto mb-3 text-success" />
          <h3 className="text-2xl font-bold text-success mb-1">{challenges.length}</h3>
          <p className="text-sm text-muted-foreground">Active Challenges</p>
        </div>
        <div className="gaming-card text-center">
          <Camera className="w-8 h-8 mx-auto mb-3 text-secondary" />
          <h3 className="text-2xl font-bold text-secondary mb-1">0</h3>
          <p className="text-sm text-muted-foreground">Screenshots Taken</p>
        </div>
      </motion.div>

      {/* Interactive Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <GameMap />
      </motion.div>

      {/* Challenges */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Active Challenges
        </h2>
        <div className="space-y-4">
          {challenges.map((challenge, index) => {
            const progressPercentage = (challenge.progress / challenge.target) * 100;
            
            return (
              <motion.div
                key={challenge.id}
                className="flex items-center space-x-4 p-4 rounded-lg border border-border bg-muted/20"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  {challenge.type === 'Voice' && <Mic className="w-6 h-6 text-primary" />}
                  {challenge.type === 'Reports' && <Camera className="w-6 h-6 text-success" />}
                  {challenge.type === 'Discovery' && <Star className="w-6 h-6 text-accent" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">{challenge.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{challenge.description}</p>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{challenge.progress}/{challenge.target}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-accent">{challenge.xp} XP</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Discoveries */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Famous Locations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {discoveries.map((discovery, index) => (
            <motion.div
              key={discovery.name}
              className={`flex items-center space-x-3 p-4 rounded-lg border transition-all duration-300 ${
                discovery.discovered 
                  ? 'bg-success/10 border-success/30' 
                  : 'bg-muted/20 border-muted/30'
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                discovery.discovered ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {discovery.discovered ? <Star className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <h3 className={`font-bold ${discovery.discovered ? 'text-success' : 'text-muted-foreground'}`}>
                  {discovery.name}
                </h3>
                <p className="text-sm text-muted-foreground">{discovery.type}</p>
              </div>
              <div className="text-right">
                <div className={`text-sm font-semibold ${discovery.discovered ? 'text-accent' : 'text-muted-foreground'}`}>
                  {discovery.xp} XP
                </div>
                {discovery.discovered ? (
                  <div className="text-xs text-success">Discovered!</div>
                ) : (
                  <div className="text-xs text-muted-foreground">Locked</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Explore;