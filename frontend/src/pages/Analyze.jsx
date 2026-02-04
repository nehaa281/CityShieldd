import React, { useState } from 'react';
import axios from 'axios';
import { Shield, Wind, Volume2, Car, HardHat, AlertTriangle, CheckCircle, Hammer } from 'lucide-react';
import ImpactMap from '../components/ImpactMap';

const Analyze = () => {
    // Form States
    const [locationInput, setLocationInput] = useState('');
    const [projectType, setProjectType] = useState('Residential');
    const [projectSize, setProjectSize] = useState('Medium');
    const [soilType, setSoilType] = useState('Clay');
    const [elevation, setElevation] = useState('Flat');
    const [drainage, setDrainage] = useState('Moderate');
    const [material, setMaterial] = useState('Standard');

    // Analysis States
    const [analysisResult, setAnalysisResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [mapCenter, setMapCenter] = useState([28.6139, 77.2090]); // Default New Delhi

    const handleAnalyze = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5001/api/analyze', {
                location: locationInput,
                projectType,
                projectSize,
                soilType,
                elevation,
                drainage,
                material
            });
            setAnalysisResult(response.data);
            
            // Update map center with returned coordinates
            if (response.data.coordinates) {
                setMapCenter([response.data.coordinates.lat, response.data.coordinates.lng]);
            }
        } catch (error) {
            console.error("Error analyzing:", error);
            alert("Failed to analyze project. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (risk) => {
        if (risk === 'High') return 'text-red-600';
        if (risk === 'Medium') return 'text-yellow-600';
        return 'text-green-600';
    };

    const getRiskBg = (risk) => {
        if (risk === 'High') return 'bg-red-50 border-red-500';
        if (risk === 'Medium') return 'bg-yellow-50 border-yellow-500';
        return 'bg-green-50 border-green-500';
    };

    return (
        <div className="h-[calc(100vh-6rem)] flex gap-6">
            {/* Left Column: Input & Results */}
            <div className="w-1/3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-600" /> Project Parameters
                    </h2>
                    <form onSubmit={handleAnalyze} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Location</label>
                            <input 
                                type="text" 
                                placeholder="Enter address or coordinates..." 
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                value={locationInput}
                                onChange={(e) => setLocationInput(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Project Type</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
                                    <option>Residential</option>
                                    <option>Commercial</option>
                                    <option>Industrial</option>
                                    <option>Infrastructure</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Size / Scale</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={projectSize} onChange={(e) => setProjectSize(e.target.value)}>
                                    <option>Small</option>
                                    <option>Medium</option>
                                    <option>Large</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Soil Type</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={soilType} onChange={(e) => setSoilType(e.target.value)}>
                                    <option>Rocky (Stable)</option>
                                    <option>Clay (Medium)</option>
                                    <option>Sandy (Unstable)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Slope</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={elevation} onChange={(e) => setElevation(e.target.value)}>
                                    <option>Flat</option>
                                    <option>Moderate Slope</option>
                                    <option>Steep</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Drainage</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={drainage} onChange={(e) => setDrainage(e.target.value)}>
                                    <option>Good</option>
                                    <option>Moderate</option>
                                    <option>Poor</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Material</label>
                                <select className="w-full p-2 border border-gray-300 rounded-md bg-white" value={material} onChange={(e) => setMaterial(e.target.value)}>
                                    <option>Standard</option>
                                    <option>Eco-friendly</option>
                                    <option>High Carbon</option>
                                </select>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md disabled:bg-blue-300 flex items-center justify-center gap-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <span>Analyzing...</span>
                            ) : (
                                <>
                                    <Hammer className="w-4 h-4" /> Analyze Impact
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Results Panel */}
                {analysisResult && (
                    <div className="animate-fade-in space-y-4 pb-6">
                        {/* Score Card */}
                        <div className={`p-5 rounded-xl border-l-4 bg-white shadow-md ${getRiskBg(analysisResult.riskLevel)}`}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm text-gray-600 font-medium uppercase tracking-wide">Impact Score</p>
                                    <h2 className="text-4xl font-bold mt-1">{analysisResult.score}<span className="text-lg text-gray-400 font-normal">/100</span></h2>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold bg-white border shadow-sm ${getRiskColor(analysisResult.riskLevel)}`}>
                                        {analysisResult.riskLevel} Risk
                                    </span>
                                </div>
                            </div>
                            <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
                                <div 
                                    className={`h-2.5 rounded-full ${analysisResult.riskLevel === 'High' ? 'bg-red-600' : analysisResult.riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-green-600'}`} 
                                    style={{ width: `${analysisResult.score}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Factors Breakdown */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <Wind className="w-5 h-5 text-blue-500 mb-1" />
                                <span className="text-xs text-gray-500">Air Quality</span>
                                <span className="font-bold text-gray-800">{analysisResult.breakdown.airQuality}%</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <Volume2 className="w-5 h-5 text-purple-500 mb-1" />
                                <span className="text-xs text-gray-500">Noise</span>
                                <span className="font-bold text-gray-800">{analysisResult.breakdown.noise}%</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <Car className="w-5 h-5 text-orange-500 mb-1" />
                                <span className="text-xs text-gray-500">Traffic</span>
                                <span className="font-bold text-gray-800">{analysisResult.breakdown.traffic}%</span>
                            </div>
                            <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <HardHat className="w-5 h-5 text-yellow-600 mb-1" />
                                <span className="text-xs text-gray-500">Safety</span>
                                <span className="font-bold text-gray-800">{analysisResult.breakdown.safety}%</span>
                            </div>
                            <div className="col-span-2 bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                <Hammer className="w-5 h-5 text-gray-600 mb-1" />
                                <span className="text-xs text-gray-500">Construction Feasibility</span>
                                <span className="font-bold text-gray-800">{analysisResult.breakdown.construction}%</span>
                            </div>
                        </div>

                        {/* Mitigations */}
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-semibold mb-3 flex items-center gap-2 text-gray-800">
                                <CheckCircle className="w-5 h-5 text-green-600" /> Recommended Actions
                            </h3>
                            <ul className="text-sm space-y-3">
                                {analysisResult.mitigations.map((item, idx) => (
                                    <li key={idx} className="flex gap-3 items-start bg-gray-50 p-2 rounded-lg">
                                        <span className="text-blue-500 mt-0.5">•</span>
                                        <span className="text-gray-700 leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Column: Map */}
            <div className="w-2/3 bg-gray-100 rounded-xl relative overflow-hidden border border-gray-200">
                <ImpactMap 
                    coordinates={mapCenter ? { lat: mapCenter[0], lng: mapCenter[1] } : null}
                    score={analysisResult?.score}
                    details={analysisResult ? {
                        'Risk Level': analysisResult.riskLevel,
                        'Air Quality': analysisResult.breakdown.airQuality,
                        'Noise Level': analysisResult.breakdown.noise
                    } : null}
                />
            </div>
        </div>
    );
};

export default Analyze;