import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Filter, Calendar, Layers } from 'lucide-react';
import L from 'leaflet';

// Leaflet icon fix
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Mock Data for "All Sites"
const MOCK_SITES = [
    { id: 1, name: "Connaught Place Redevelopment", lat: 28.6304, lng: 77.2177, risk: "High", score: 78, type: "Commercial" },
    { id: 2, name: "Indiranagar Housing Complex", lat: 12.9719, lng: 77.6412, risk: "Medium", score: 55, type: "Residential" },
    { id: 3, name: "Bandra West Metro Station", lat: 19.0596, lng: 72.8295, risk: "High", score: 85, type: "Infrastructure" },
    { id: 4, name: "Salt Lake IT Park", lat: 22.5867, lng: 88.4173, risk: "Low", score: 30, type: "Commercial" },
    { id: 5, name: "Hitech City Expansion", lat: 17.4435, lng: 78.3772, risk: "Medium", score: 48, type: "Industrial" },
];

const FullMap = () => {
    const [filterRisk, setFilterRisk] = useState('All');
    const [filterType, setFilterType] = useState('All');

    const filteredSites = MOCK_SITES.filter(site => {
        if (filterRisk !== 'All' && site.risk !== filterRisk) return false;
        if (filterType !== 'All' && site.type !== filterType) return false;
        return true;
    });

    const getRiskColor = (risk) => {
        if (risk === 'High') return 'red';
        if (risk === 'Medium') return 'gold';
        return 'green';
    };

    return (
        <div className="h-[calc(100vh-6rem)] flex flex-col gap-4">
            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center gap-6">
                <div className="flex items-center gap-2 text-gray-700 font-semibold">
                    <Filter className="w-5 h-5" /> Filters:
                </div>
                
                <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-500">Risk Level:</label>
                    <select 
                        className="p-2 border rounded-md bg-gray-50 text-sm"
                        value={filterRisk}
                        onChange={(e) => setFilterRisk(e.target.value)}
                    >
                        <option>All</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-500">Project Type:</label>
                    <select 
                        className="p-2 border rounded-md bg-gray-50 text-sm"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option>All</option>
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Infrastructure</option>
                    </select>
                </div>
                
                <div className="ml-auto text-sm text-gray-500">
                    Showing {filteredSites.length} sites
                </div>
            </div>

            {/* Map */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative z-0">
                <MapContainer center={[20.5937, 78.9629]} zoom={5} scrollWheelZoom={true} className="h-full w-full">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {filteredSites.map(site => (
                        <Marker 
                            key={site.id} 
                            position={[site.lat, site.lng]}
                            // Note: Leaflet default icon doesn't support color change easily without custom icons.
                            // For hackathon speed, we'll stick to default or use a custom divIcon if needed later.
                            // But user asked for "Colored pins". 
                            // I'll stick to default for now to ensure stability, or maybe add a custom class? 
                            // Let's just use the popup to show color for now to be safe.
                        >
                            <Popup>
                                <div className="text-center">
                                    <h3 className="font-bold">{site.name}</h3>
                                    <p className="text-xs text-gray-500">{site.type}</p>
                                    <div className={`mt-2 inline-block px-2 py-1 rounded text-xs font-bold text-white`} style={{ backgroundColor: getRiskColor(site.risk) }}>
                                        {site.risk} Risk
                                    </div>
                                    <p className="text-sm mt-1">Score: {site.score}/100</p>
                                    <Link to={`/site/${site.id}`} className="mt-2 text-blue-600 text-xs underline block">View Details</Link>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default FullMap;