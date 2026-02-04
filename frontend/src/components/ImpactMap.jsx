import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default icon path issues
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map center updates
const RecenterMap = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, map.getZoom());
        }
    }, [center, map]);
    return null;
};

/**
 * ImpactMap Component
 * 
 * @param {Object} coordinates - { lat: number, lng: number }
 * @param {number} score - Impact score (0-100)
 * @param {Object} details - Additional details to display in popup
 */
const ImpactMap = ({ coordinates, score, details }) => {
    // Default center (New Delhi) if no coordinates provided
    const defaultCenter = [28.6139, 77.2090];
    const center = coordinates ? [coordinates.lat, coordinates.lng] : defaultCenter;

    // Determine marker color based on score (if provided)
    // Note: Leaflet markers are images by default, so we'd typically swap the icon URL
    // For simplicity, we'll stick to the standard blue marker but could extend this later
    // with custom colored icons based on risk level.

    return (
        <div className="h-full w-full rounded-xl overflow-hidden border border-gray-200 shadow-sm relative z-0">
            <MapContainer 
                center={center} 
                zoom={13} 
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                <RecenterMap center={center} />

                {coordinates && (
                    <Marker position={center}>
                        <Popup>
                            <div className="min-w-[200px]">
                                <h3 className="font-bold text-gray-800 mb-2">Project Location</h3>
                                {score !== undefined && (
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-sm text-gray-500">Impact Score:</span>
                                        <span className={`font-bold ${
                                            score > 70 ? 'text-red-600' : 
                                            score > 40 ? 'text-yellow-600' : 
                                            'text-green-600'
                                        }`}>
                                            {score}/100
                                        </span>
                                    </div>
                                )}
                                {details && (
                                    <div className="text-xs text-gray-600 space-y-1">
                                        {Object.entries(details).map(([key, value]) => (
                                            <div key={key} className="flex justify-between">
                                                <span className="capitalize">{key}:</span>
                                                <span className="font-medium">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                )}
            </MapContainer>
        </div>
    );
};

export default ImpactMap;
