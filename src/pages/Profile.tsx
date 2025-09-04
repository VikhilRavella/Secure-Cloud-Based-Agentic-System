import React from 'react';
import { motion } from 'framer-motion';
import { User, Trophy, MapPin, Zap, Star, Calendar } from 'lucide-react';

const Profile = () => {
  const userStats = {
    name: 'Geo Explorer',
    level: 1,
    xp: 0,
    nextLevelXp: 1000,
    joinDate: new Date().toLocaleDateString(),
    achievements: 0,
    locationsVisited: 0,
    reportsGenerated: 0,
    voiceCommandsUsed: 0,
  };

  const achievements = [
    { name: 'First Steps', description: 'Created your first marker', unlocked: false, xp: 100 },
    { name: 'Voice Master', description: 'Used 10 voice commands', unlocked: false, xp: 250 },
    { name: 'Report Writer', description: 'Generated 5 reports', unlocked: false, xp: 300 },
    { name: 'Globe Trotter', description: 'Visited 25 locations', unlocked: false, xp: 500 },
    { name: 'Explorer Elite', description: 'Reached level 10', unlocked: false, xp: 1000 },
  ];

  const progressPercentage = (userStats.xp / userStats.nextLevelXp) * 100;

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-start space-x-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center gaming-pulse">
            <User className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {userStats.name}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-accent" />
                <span className="font-semibold">Level {userStats.level}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground">Joined {userStats.joinDate}</span>
              </div>
            </div>
            
            {/* XP Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Experience Points</span>
                <span>{userStats.xp} / {userStats.nextLevelXp} XP</span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="gaming-card text-center">
          <MapPin className="w-8 h-8 mx-auto mb-3 text-primary" />
          <h3 className="text-2xl font-bold text-primary mb-1">{userStats.locationsVisited}</h3>
          <p className="text-sm text-muted-foreground">Locations Visited</p>
        </div>
        <div className="gaming-card text-center">
          <Trophy className="w-8 h-8 mx-auto mb-3 text-accent" />
          <h3 className="text-2xl font-bold text-accent mb-1">{userStats.reportsGenerated}</h3>
          <p className="text-sm text-muted-foreground">Reports Generated</p>
        </div>
        <div className="gaming-card text-center">
          <Zap className="w-8 h-8 mx-auto mb-3 text-success" />
          <h3 className="text-2xl font-bold text-success mb-1">{userStats.voiceCommandsUsed}</h3>
          <p className="text-sm text-muted-foreground">Voice Commands</p>
        </div>
        <div className="gaming-card text-center">
          <Star className="w-8 h-8 mx-auto mb-3 text-secondary" />
          <h3 className="text-2xl font-bold text-secondary mb-1">{userStats.achievements}</h3>
          <p className="text-sm text-muted-foreground">Achievements</p>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Achievements
        </h2>
        <div className="space-y-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.name}
              className={`flex items-center space-x-4 p-4 rounded-lg border transition-all duration-300 ${
                achievement.unlocked
                  ? 'bg-success/10 border-success/30'
                  : 'bg-muted/20 border-muted/30'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                achievement.unlocked ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                <Trophy className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className={`font-bold ${achievement.unlocked ? 'text-success' : 'text-muted-foreground'}`}>
                  {achievement.name}
                </h3>
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
              <div className="text-right">
                <div className={`text-sm font-semibold ${achievement.unlocked ? 'text-accent' : 'text-muted-foreground'}`}>
                  {achievement.xp} XP
                </div>
                {achievement.unlocked ? (
                  <div className="text-xs text-success">Unlocked!</div>
                ) : (
                  <div className="text-xs text-muted-foreground">Locked</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Profile Actions */}
      <motion.div
        className="gaming-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h3 className="text-xl font-bold mb-4 text-primary">Profile Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="gaming-button-secondary p-4 text-left">
            <h4 className="font-semibold mb-1">Edit Profile</h4>
            <p className="text-sm text-muted-foreground">Update your name and preferences</p>
          </button>
          <button className="gaming-button-secondary p-4 text-left">
            <h4 className="font-semibold mb-1">Export Data</h4>
            <p className="text-sm text-muted-foreground">Download your exploration history</p>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;