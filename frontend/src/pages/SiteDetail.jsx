import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Shield, Wind, Volume2, Car, HardHat, FileText, Download, CheckCircle, AlertTriangle } from 'lucide-react';

const SiteDetail = () => {
    const { id } = useParams();

    // Mock Data based on ID (In real app, fetch from API)
    const siteData = {
        id: id,
        name: "Connaught Place Redevelopment",
        location: "Inner Circle, Connaught Place, New Delhi",
        type: "Commercial",
        score: 78,
        risk: "High",
        date: "2023-10-15",
        breakdown: {
            airQuality: 85,
            noise: 92,
            traffic: 65,
            safety: 70,
            construction: 80
        },
        mitigations: [
            "Install anti-smog guns and dust barriers.",
            "Restrict high-noise activities to daytime hours (9 AM - 5 PM).",
            "Deploy traffic marshals at entry/exit points.",
            "Mandatory Environmental Impact Assessment (EIA) review."
        ]
    };

    const getRiskColor = (risk) => {
        if (risk === 'High') return 'text-red-600 bg-red-50 border-red-200';
        if (risk === 'Medium') return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-green-600 bg-green-50 border-green-200';
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <Link to="/full-map" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition">
                <ArrowLeft className="w-4 h-4" /> Back to Map
            </Link>

            {/* Header */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-3xl font-bold text-gray-900">{siteData.name}</h1>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getRiskColor(siteData.risk)}`}>
                            {siteData.risk} Risk
                        </span>
                    </div>
                    <p className="text-gray-500 flex items-center gap-2">
                        <span className="font-semibold text-gray-700">Type:</span> {siteData.type}
                        <span className="w-1 h-1 bg-gray-400 rounded-full mx-2"></span>
                        <span className="font-semibold text-gray-700">Analyzed:</span> {siteData.date}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Impact Score</p>
                    <div className="text-5xl font-black text-gray-800">{siteData.score}<span className="text-xl text-gray-400 font-medium">/100</span></div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Score Breakdown */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-blue-600" /> Factor Breakdown
                        </h2>
                        <div className="space-y-4">
                            {[
                                { label: 'Air Quality Impact', value: siteData.breakdown.airQuality, icon: <Wind className="w-4 h-4" />, color: 'bg-blue-500' },
                                { label: 'Noise Pollution', value: siteData.breakdown.noise, icon: <Volume2 className="w-4 h-4" />, color: 'bg-purple-500' },
                                { label: 'Traffic Disruption', value: siteData.breakdown.traffic, icon: <Car className="w-4 h-4" />, color: 'bg-orange-500' },
                                { label: 'Safety Risks', value: siteData.breakdown.safety, icon: <HardHat className="w-4 h-4" />, color: 'bg-yellow-500' },
                            ].map((item, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="flex items-center gap-2 text-gray-700 font-medium">
                                            {item.icon} {item.label}
                                        </span>
                                        <span className="font-bold">{item.value}%</span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-2">
                                        <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.value}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-green-700">
                            <CheckCircle className="w-5 h-5" /> Required Mitigations
                        </h2>
                        <ul className="space-y-3">
                            {siteData.mitigations.map((item, idx) => (
                                <li key={idx} className="flex gap-3 items-start bg-green-50 p-3 rounded-lg border border-green-100">
                                    <span className="text-green-600 mt-0.5 font-bold">•</span>
                                    <span className="text-gray-800 text-sm leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Sidebar Actions */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                        <h2 className="text-lg font-bold mb-4">Actions</h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                                <Download className="w-4 h-4" /> Download Report
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
                                <FileText className="w-4 h-4" /> View Regulations
                            </button>
                        </div>
                    </div>

                    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
                        <div className="flex items-center gap-2 text-orange-800 font-bold mb-2">
                            <AlertTriangle className="w-5 h-5" /> Analyst Note
                        </div>
                        <p className="text-sm text-orange-800 leading-relaxed">
                            This site has a high risk score primarily due to its proximity to a school and high base noise levels. Immediate mitigation plan approval is required before breaking ground.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SiteDetail;