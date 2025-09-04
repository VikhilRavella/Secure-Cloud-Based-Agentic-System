import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion } from 'framer-motion';
import { MapPin, Layers, Camera, Mic } from 'lucide-react';
import { ReportGenerator } from '../utils/reportGenerator';
import { Location } from '../types';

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
      
      const location: Location = {
        lat: center.lat,
        lng: center.lng,
        name: 'Current Location'
      };
      
      const report = await ReportGenerator.generatePDFReport(
        `Report - ${new Date().toLocaleDateString()}`,
        location,
        mapContainer.current
      );
      
      if (onReportGenerated) {
        onReportGenerated(report);
      }
      
      // Show success message
      console.log('Report generated successfully!');
    } catch (error) {
      console.error('Failed to generate report:', error);
    }
  };

  const processVoiceCommand = async (command: string) => {
    if (!map.current) return;

    if (command.includes('zoom to')) {
      const location = command.replace('zoom to', '').trim();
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
      }
    } catch (error) {
      console.error('Geocoding error:', error);
    }
  };

  return (
    <div className="gaming-card p-0 overflow-hidden">
      <div className="relative h-[500px] w-full">
        {/* Map Container */}
        <div ref={mapContainer} className="absolute inset-0" />
        
        {/* Map Controls */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2 z-[1000]">
          <motion.button
            onClick={generateReport}
            className="gaming-button-secondary p-3 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Camera className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={switchLayer}
            className="gaming-button-secondary p-3 rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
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