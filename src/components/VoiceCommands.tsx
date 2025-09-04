import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, X, Volume2, HelpCircle } from 'lucide-react';

interface VoiceCommandsProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceCommands: React.FC<VoiceCommandsProps> = ({ isOpen, onClose }) => {
  const commands = [
    {
      category: 'Navigation',
      commands: [
        { phrase: 'Zoom to [location]', description: 'Navigate to any city or landmark' },
        { phrase: 'Go to Paris', description: 'Example: Navigate to a specific city' },
        { phrase: 'Show my location', description: 'Center map on current location' },
      ]
    },
    {
      category: 'Map Controls',
      commands: [
        { phrase: 'Show satellite view', description: 'Switch to satellite imagery' },
        { phrase: 'Show road layer', description: 'Switch to street map view' },
        { phrase: 'Add marker here', description: 'Add a marker at map center' },
      ]
    },
    {
      category: 'Reports & Actions',
      commands: [
        { phrase: 'Generate report', description: 'Create a PDF report of current view' },
        { phrase: 'Open reports', description: 'Navigate to Reports page' },
        { phrase: 'Show agencies', description: 'Navigate to Agencies page' },
      ]
    },
    {
      category: 'Gaming Features',
      commands: [
        { phrase: 'Show profile', description: 'View your gaming profile' },
        { phrase: 'Open explore', description: 'Go to exploration mode' },
        { phrase: 'Check achievements', description: 'View your progress' },
      ]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="gaming-card max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Mic className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Voice Commands Guide
                  </h2>
                  <p className="text-muted-foreground">Learn all available voice commands</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-muted/20 text-muted-foreground hover:bg-muted/30 hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Instructions */}
            <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-start space-x-3">
                <Volume2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-primary mb-2">How to Use Voice Commands</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Click the floating microphone button or any voice command button</li>
                    <li>• Wait for the "Listening..." indicator to appear</li>
                    <li>• Speak clearly and wait for the command to be processed</li>
                    <li>• Commands are case-insensitive and work with natural speech</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Commands Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {commands.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                  <h3 className="text-lg font-bold text-accent border-b border-accent/30 pb-2">
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.commands.map((cmd, cmdIndex) => (
                      <motion.div
                        key={cmdIndex}
                        className="p-3 rounded-lg bg-muted/20 border border-muted/30 hover:bg-muted/30 transition-colors"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="font-mono text-sm text-primary mb-1">
                          "{cmd.phrase}"
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {cmd.description}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <HelpCircle className="w-4 h-4" />
                  <span>Commands work in any supported browser with microphone access</span>
                </div>
                <button
                  onClick={onClose}
                  className="gaming-button px-6 py-2"
                >
                  Got It!
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VoiceCommands;