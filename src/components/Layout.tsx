import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, User, FileText, Building2, Compass, Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import VoiceCommands from './VoiceCommands';

const Layout = () => {
  const [showVoiceCommands, setShowVoiceCommands] = React.useState(false);

  const navItems = [
    { path: '/', icon: Home, label: 'Home', color: 'primary' },
    { path: '/profile', icon: User, label: 'Profile', color: 'secondary' },
    { path: '/reports', icon: FileText, label: 'Reports', color: 'success' },
    { path: '/agencies', icon: Building2, label: 'Agencies', color: 'accent' },
    { path: '/explore', icon: Compass, label: 'Explore', color: 'primary' },
  ];

  const handleVoiceCommand = () => {
    setShowVoiceCommands(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="gaming-card mx-4 mt-4 mb-6">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center gaming-pulse">
              <Compass className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              GeoGaming HQ
            </h1>
          </motion.div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'gaming-button'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </motion.div>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 pb-6">
        <Outlet />
      </main>

      {/* Floating Voice Button */}
      <motion.button
        onClick={handleVoiceCommand}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full gaming-button-secondary flex items-center justify-center gaming-float"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Mic className="w-8 h-8" />
      </motion.button>

      {/* Voice Commands Modal */}
      <VoiceCommands 
        isOpen={showVoiceCommands} 
        onClose={() => setShowVoiceCommands(false)} 
      />
    </div>
  );
};

export default Layout;