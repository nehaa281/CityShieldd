import React from 'react';
import { 
  Shield, 
  Activity, 
  Wind, 
  FileCheck, 
  Map as MapIcon, 
  Zap, 
  BarChart3, 
  Globe, 
  Cpu, 
  ArrowRight 
} from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            {/* Hero Section */}
            <div className="max-w-4xl mx-auto text-center mb-16">
                <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-6">
                    <Shield className="w-10 h-10 text-blue-600" />
                </div>
                <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                    About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">CityShield</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Bridging the gap between urban development and environmental sustainability through AI-driven insights and real-time data.
                </p>
            </div>

            {/* Mission Statement */}
            <div className="max-w-5xl mx-auto mb-20">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="md:flex">
                        <div className="md:w-1/2 p-10 bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-center">
                            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                            <p className="text-blue-100 text-lg leading-relaxed">
                                To empower city planners, developers, and regulators with an intelligent decision-support system that ensures every construction project contributes to a healthier, smarter, and more sustainable urban future.
                            </p>
                        </div>
                        <div className="md:w-1/2 p-10 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Core Objectives</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <div className="flex-shrink-0 p-1 bg-green-100 rounded-full mt-1">
                                        <Activity className="w-4 h-4 text-green-600" />
                                    </div>
                                    <span className="ml-3 text-gray-600">Minimize environmental impact of new constructions</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="flex-shrink-0 p-1 bg-blue-100 rounded-full mt-1">
                                        <FileCheck className="w-4 h-4 text-blue-600" />
                                    </div>
                                    <span className="ml-3 text-gray-600">Streamline regulatory compliance checks</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="flex-shrink-0 p-1 bg-indigo-100 rounded-full mt-1">
                                        <Zap className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    <span className="ml-3 text-gray-600">Accelerate approval processes with data-backed decisions</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Key Features Grid */}
            <div className="max-w-6xl mx-auto mb-20">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How CityShield Works</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                            <Cpu className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Analysis</h3>
                        <p className="text-gray-600 mb-4">
                            Leveraging Google Gemini AI to analyze construction proposals against complex environmental regulations and generate instant impact reports.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-6">
                            <Wind className="w-6 h-6 text-sky-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Real-Time Data</h3>
                        <p className="text-gray-600 mb-4">
                            Integration with Open-Meteo for live AQI and weather data, ensuring assessments are based on current environmental conditions.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                            <MapIcon className="w-6 h-6 text-amber-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Geospatial Intelligence</h3>
                        <p className="text-gray-600 mb-4">
                            Interactive maps using Leaflet and OpenStreetMap to visualize project locations, nearby sensitive zones, and impact radii.
                        </p>
                    </div>
                </div>
            </div>

            {/* Problem vs Solution */}
            <div className="max-w-5xl mx-auto mb-20">
                <div className="grid md:grid-cols-2 gap-10">
                    <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
                        <h3 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
                            <span className="w-8 h-8 bg-red-200 rounded-full flex items-center justify-center mr-3 text-sm">!</span>
                            The Challenge
                        </h3>
                        <p className="text-red-700 mb-6">
                            Rapid urbanization creates critical gaps in environmental management:
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start text-red-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Unchecked construction leading to severe air & noise pollution
                            </li>
                            <li className="flex items-start text-red-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Lack of real-time tools for pre-approval impact assessment
                            </li>
                            <li className="flex items-start text-red-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Opaque approval processes and regulatory bottlenecks
                            </li>
                        </ul>
                    </div>

                    <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
                        <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center">
                            <span className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center mr-3 text-sm">✓</span>
                            The CityShield Solution
                        </h3>
                        <p className="text-green-700 mb-6">
                            A comprehensive platform for sustainable urban growth:
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start text-green-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Predictive modeling to identify risks before ground is broken
                            </li>
                            <li className="flex items-start text-green-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Automated compliance scoring against local environmental laws
                            </li>
                            <li className="flex items-start text-green-700">
                                <ArrowRight className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                Data-driven mitigation strategies to reduce carbon footprint
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Future Scope */}
            <div className="max-w-4xl mx-auto text-center bg-white rounded-3xl p-10 shadow-lg border border-gray-100">
                <Globe className="w-12 h-12 text-blue-600 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Looking Ahead</h2>
                <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                    We are constantly evolving. Our roadmap includes integrating satellite imagery for automated violation detection, deploying IoT sensor networks for hyper-local monitoring, and implementing blockchain for immutable approval records.
                </p>
                <div className="inline-flex gap-4">
                    <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">Satellite Imagery</span>
                    <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">IoT Networks</span>
                    <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">Blockchain Transparency</span>
                </div>
            </div>
        </div>
    );
};

export default About;
