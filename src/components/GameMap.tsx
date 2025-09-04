import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';
import { MapPin, Layers, Camera, Mic, Search } from 'lucide-react';
import { ReportGenerator } from '../utils/reportGenerator';
import { Location } from '../types';
import { useApp } from '../contexts/AppContext';
import { useToast } from '../hooks/use-toast';

// Fix for default Leaflet icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface GameMapProps {
  onLocationSelect?: (lat: number, lng: number, name: string) => void;
  onReportGenerated?: (report: any) => void;
}

const GameMap: React.FC<GameMapProps> = ({ onLocationSelect, onReportGenerated }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [currentLayer, setCurrentLayer] = useState<'osm' | 'satellite'>('osm');
  const [markers, setMarkers] = useState<L.Marker[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  const { addReport, updateStats } = useApp();
  const { toast } = useToast();

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialize map
    map.current = L.map(mapContainer.current, {
      center: [40.7128, -74.0060], // New York City
      zoom: 10,
      zoomControl: false,
    });

    // Add custom zoom control
    L.control.zoom({
      position: 'topright'
    }).addTo(map.current);

    // Add default OSM layer
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    });

    // Add satellite layer
    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri'
    });

    osmLayer.addTo(map.current);

    // Store layers for switching
    (map.current as any).layers = {
      osm: osmLayer,
      satellite: satelliteLayer
    };

    // Add click event
    map.current.on('click', (e) => {
      const { lat, lng } = e.latlng;
      addMarker(lat, lng);
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  const addMarker = (lat: number, lng: number, name?: string) => {
    if (!map.current) return;

    const marker = L.marker([lat, lng])
      .addTo(map.current)
      .bindPopup(`Location: ${name || 'Unknown'}<br>Lat: ${lat.toFixed(4)}<br>Lng: ${lng.toFixed(4)}`);

    setMarkers(prev => [...prev, marker]);
    
    if (onLocationSelect) {
      onLocationSelect(lat, lng, name || 'Unknown Location');
    }
  };

  const switchLayer = () => {
    if (!map.current) return;

    const layers = (map.current as any).layers;
    const newLayer = currentLayer === 'osm' ? 'satellite' : 'osm';
    
    map.current.removeLayer(layers[currentLayer]);
    map.current.addLayer(layers[newLayer]);
    
    setCurrentLayer(newLayer);
  };

  const handleVoiceCommand = () => {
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
      const command = event.results[0][0].transcript.toLowerCase();
      processVoiceCommand(command);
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

  const generateReport = async () => {
    if (!mapContainer.current) return;
    
    try {
      const center = map.current?.getCenter();
      if (!center) return;
      
      const zoom = map.current?.getZoom() || 10;
      const locationName = searchQuery || 'Current Location';
      
      const location: Location = {
        lat: center.lat,
        lng: center.lng,
        name: locationName
      };
      
      const report = await ReportGenerator.generatePDFReport(
        `${locationName} Report`,
        location,
        mapContainer.current
      );
      
      // Add to app state
      addReport(report);
      updateStats('reportsGenerated');
      
      if (onReportGenerated) {
        onReportGenerated(report);
      }
      
      toast({
        title: "Report Generated!",
        description: `Successfully created report for ${locationName}`,
      });
      
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast({
        title: "Report Failed",
        description: "Could not generate the report. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Search Required",
        description: "Please enter a location to search for.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSearching(true);
    await searchAndZoom(searchQuery);
    setIsSearching(false);
  };

  const processVoiceCommand = async (command: string) => {
    if (!map.current) return;

    updateStats('voiceCommandsUsed');
    
    if (command.includes('zoom to')) {
      const location = command.replace('zoom to', '').trim();
      setSearchQuery(location);
      await searchAndZoom(location);
    } else if (command.includes('satellite') || command.includes('terrain')) {
      if (currentLayer !== 'satellite') {
        switchLayer();
      }
    } else if (command.includes('road') || command.includes('street')) {
      if (currentLayer !== 'osm') {
        switchLayer();
      }
    } else if (command.includes('add marker')) {
      const center = map.current.getCenter();
      addMarker(center.lat, center.lng, 'Voice Command Marker');
    } else if (command.includes('generate report')) {
      await generateReport();
    }
    
    toast({
      title: "Voice Command Processed",
      description: `Executed: "${command}"`,
    });
  };

  const searchAndZoom = async (locationName: string) => {
    try {
      // Using Nominatim for geocoding (free OpenStreetMap service)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(locationName)}&limit=1`
      );
      const data = await response.json();
      
      if (data && data.length > 0) {
        const { lat, lon, display_name } = data[0];
        map.current?.setView([parseFloat(lat), parseFloat(lon)], 12);
        addMarker(parseFloat(lat), parseFloat(lon), display_name);
        updateStats('locationsExplored');
        
        toast({
          title: "Location Found!",
          description: `Navigated to ${display_name}`,
        });
      } else {
        toast({
          title: "Location Not Found",
          description: `Could not find "${locationName}". Please try a different search.`,
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      toast({
        title: "Search Error",
        description: "Could not search for location. Please check your connection.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="gaming-card p-0 overflow-hidden">
      <div className="relative h-[500px] w-full">
        {/* Map Container */}
        <div ref={mapContainer} className="absolute inset-0" />
        
        {/* Search Bar */}
        <div className="absolute top-4 left-4 right-4 z-[1000]">
          <div className="flex space-x-2 max-w-md">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search for a location..."
                className="w-full px-4 py-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <motion.button
              onClick={handleSearch}
              disabled={isSearching}
              className="gaming-button-secondary p-2 rounded-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-20 left-4 flex flex-col space-y-2 z-[1000]">
          <motion.button
            onClick={generateReport}
            className="gaming-button-secondary p-3 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Generate Report"
          >
            <Camera className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={switchLayer}
            className="gaming-button-secondary p-3 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Switch Layer"
          >
            <Layers className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={handleVoiceCommand}
            className={`p-3 rounded-lg transition-all duration-300 ${
              isListening 
                ? 'gaming-button gaming-pulse' 
                : 'gaming-button-secondary'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Voice Commands"
          >
            <Mic className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Map Info */}
        <div className="absolute bottom-4 left-4 right-4 gaming-card p-4 z-[1000]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Current Layer</p>
              <p className="font-semibold text-primary">
                {currentLayer === 'osm' ? 'Street Map' : 'Satellite View'}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Markers</p>
              <p className="font-semibold text-accent">{markers.length}</p>
            </div>
          </div>
        </div>

        {/* Voice Status */}
        {isListening && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[1001]">
            <motion.div 
              className="gaming-card p-6 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Mic className="w-8 h-8 mx-auto mb-2 text-primary gaming-pulse" />
              <p className="text-lg font-semibold">Listening...</p>
              <p className="text-sm text-muted-foreground">Try: "zoom to Paris" or "add marker"</p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameMap;