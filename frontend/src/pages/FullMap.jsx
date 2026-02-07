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

// Custom Colored Icons
const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const goldIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const greenIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const getMarkerIcon = (risk) => {
    switch(risk) {
        case 'High': return redIcon;
        case 'Medium': return goldIcon;
        case 'Low': return greenIcon;
        default: return redIcon;
    }
};

// Mock Data for "All Sites"
const MOCK_SITES = [
    { id: 1, name: "Connaught Place Redevelopment", lat: 28.6304, lng: 77.2177, risk: "High", score: 78, type: "Commercial" }, // Delhi
    { id: 2, name: "Indiranagar Housing Complex", lat: 12.9719, lng: 77.6412, risk: "Medium", score: 55, type: "Residential" }, // Bangalore
    { id: 3, name: "Bandra West Metro Station", lat: 19.0596, lng: 72.8295, risk: "High", score: 85, type: "Infrastructure" }, // Mumbai
    { id: 4, name: "Salt Lake IT Park", lat: 22.5867, lng: 88.4173, risk: "Low", score: 30, type: "Commercial" }, // Kolkata
    { id: 5, name: "Hitech City Expansion", lat: 17.4435, lng: 78.3772, risk: "Medium", score: 48, type: "Industrial" }, // Hyderabad
    { id: 6, name: "Gift City Financial Hub", lat: 23.1557, lng: 72.6853, risk: "Low", score: 25, type: "Commercial" }, // Gandhinagar/Ahmedabad
    { id: 7, name: "Chennai Port Modernization", lat: 13.0827, lng: 80.2707, risk: "Medium", score: 65, type: "Infrastructure" }, // Chennai
    { id: 8, name: "Pune Hinjewadi IT Park", lat: 18.5913, lng: 73.7389, risk: "Medium", score: 58, type: "Industrial" }, // Pune
    { id: 9, name: "Jaipur Metro Phase 2", lat: 26.9124, lng: 75.7873, risk: "High", score: 82, type: "Infrastructure" }, // Jaipur
    { id: 10, name: "Kochi Smart City Project", lat: 9.9312, lng: 76.2673, risk: "Low", score: 28, type: "Residential" }, // Kochi
    { id: 11, name: "Lucknow Gomti Nagar Extension", lat: 26.8467, lng: 80.9462, risk: "Medium", score: 52, type: "Residential" }, // Lucknow
    { id: 12, name: "Guwahati Riverfront Development", lat: 26.1445, lng: 91.7362, risk: "High", score: 75, type: "Infrastructure" }, // Guwahati (North East)
    { id: 13, name: "Bhopal Smart City Area", lat: 23.2599, lng: 77.4126, risk: "Low", score: 32, type: "Commercial" }, // Bhopal (Central)
    { id: 14, name: "Srinagar Dal Lake Eco-Project", lat: 34.0837, lng: 74.7973, risk: "Medium", score: 60, type: "Infrastructure" }, // Srinagar (North)
    { id: 15, name: "Visakhapatnam Steel Plant Zone", lat: 17.6868, lng: 83.2185, risk: "High", score: 88, type: "Industrial" } // Vizag (East Coast)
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

                {/* Legend */}
                <div className="flex items-center gap-4 px-4 py-1 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-xs text-gray-600">High</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span className="text-xs text-gray-600">Medium</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-xs text-gray-600">Low</span>
                    </div>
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
                            icon={getMarkerIcon(site.risk)}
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