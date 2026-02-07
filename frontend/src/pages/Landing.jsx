import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle, BarChart3, Map, Zap, Globe, HardHat } from 'lucide-react';

const Landing = () => {
    return (
        <div className="max-w-6xl mx-auto pt-12 pb-20">
            {/* Hero Section */}
            <div className="text-center space-y-8 mb-20 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                
                <div className="relative">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100 shadow-sm">
                        <Zap className="w-3 h-3 fill-current" /> Next-Gen Urban Planning
                    </div>
                    <h1 className="text-6xl font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                        Predict Impact. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Ensure Safety.</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mt-6 leading-relaxed">
                        A rule-based intelligence platform for evaluating construction risks across Smart Cities. Get instant environmental, social, and safety impact scores.
                    </p>
                </div>

                <div className="flex justify-center gap-4 pt-8">
                    <Link to="/analyze" className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-200 flex items-center gap-2">
                        Start Analysis <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link to="/about" className="px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm">
                        Our Solution
                    </Link>
                </div>
            </div>

            {/* Stats / Color Legend Preview */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-gray-100 border border-gray-100 mb-20 grid md:grid-cols-4 gap-8">
                <div className="text-center">
                    <p className="text-4xl font-black text-blue-600">Predictive</p>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Analysis</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 border-l border-gray-100">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    </div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Risk Zones</p>
                </div>
                <div className="text-center border-l border-gray-100">
                    <p className="text-4xl font-black text-gray-800">24/7</p>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">AI Support</p>
                </div>
                <div className="text-center border-l border-gray-100">
                    <p className="text-4xl font-black text-indigo-600">Sustainable</p>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Solutions</p>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-24">
                <div className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Globe className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">Site Geocoding</h3>
                    <p className="text-gray-500 leading-relaxed font-medium">
                        Instant location mapping and environmental data retrieval including AQI, noise levels, and traffic density.
                    </p>
                </div>
                <div className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <BarChart3 className="w-7 h-7 text-indigo-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">Multi-Factor Scoring</h3>
                    <p className="text-gray-500 leading-relaxed font-medium">
                        Our scoring engine weighs 12+ parameters including soil type, drainage, and proximity to sensitive areas.
                    </p>
                </div>
                <div className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <HardHat className="w-7 h-7 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">Compliance Logic</h3>
                    <p className="text-gray-500 leading-relaxed font-medium">
                        Automated mitigation recommendations based on local construction norms and environmental safety guidelines.
                    </p>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="mb-24 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
                <div className="grid md:grid-cols-4 gap-4 relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                    
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative z-10">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">1</div>
                        <h4 className="font-bold text-gray-800 mb-2">Input Details</h4>
                        <p className="text-sm text-gray-500">Enter location and construction parameters.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative z-10">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">2</div>
                        <h4 className="font-bold text-gray-800 mb-2">Analyze Data</h4>
                        <p className="text-sm text-gray-500">System fetches AQI, weather, and soil data.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative z-10">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">3</div>
                        <h4 className="font-bold text-gray-800 mb-2">Calculate Score</h4>
                        <p className="text-sm text-gray-500">AI algorithm generates an Impact Score (0-100).</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative z-10">
                        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">4</div>
                        <h4 className="font-bold text-gray-800 mb-2">Get Mitigations</h4>
                        <p className="text-sm text-gray-500">Receive actionable steps to reduce risks.</p>
                    </div>
                </div>
            </div>

            {/* Who It's For & Use Cases */}
            <div className="grid md:grid-cols-2 gap-12 mb-24 items-start">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Who It's For</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Shield className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Government & Regulators</h4>
                                <p className="text-sm text-gray-600 mt-1">Monitor compliance, issue permits, and identify high-risk zones efficiently.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <HardHat className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">Builders & Developers</h4>
                                <p className="text-sm text-gray-600 mt-1">Assess site feasibility and plan mitigation strategies before construction begins.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Globe className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">General Public</h4>
                                <p className="text-sm text-gray-600 mt-1">Stay informed about nearby construction impacts and safety measures.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Real-World Use Cases</h2>
                    <div className="grid gap-4">
                        <div className="border border-gray-200 p-5 rounded-xl hover:bg-blue-50 transition-colors">
                            <h4 className="font-bold text-gray-800 mb-2">Permit Approval</h4>
                            <p className="text-sm text-gray-600">Authorities can use the Impact Score to fast-track low-risk projects and scrutinize high-risk ones.</p>
                        </div>
                        <div className="border border-gray-200 p-5 rounded-xl hover:bg-blue-50 transition-colors">
                            <h4 className="font-bold text-gray-800 mb-2">Complaint Resolution</h4>
                            <p className="text-sm text-gray-600">Verify citizen complaints about dust or noise by checking the site's predicted impact levels.</p>
                        </div>
                        <div className="border border-gray-200 p-5 rounded-xl hover:bg-blue-50 transition-colors">
                            <h4 className="font-bold text-gray-800 mb-2">Urban Planning</h4>
                            <p className="text-sm text-gray-600">Identify safe zones for schools and hospitals away from high-impact construction areas.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hackathon Pitch Card */}
            <div className="bg-gray-900 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="text-4xl font-bold mb-6">Why CityShield Wins?</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div className="space-y-2">
                        <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">Innovation</p>
                        <p className="text-sm text-gray-300">Rule-based scoring replaces slow manual inspections.</p>
                    </div>
                    <div className="space-y-2 border-x border-gray-800 px-8">
                        <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">Impact</p>
                        <p className="text-sm text-gray-300">Protects public health by predicting noise and dust levels.</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-blue-400 font-bold uppercase tracking-widest text-xs">Scalability</p>
                        <p className="text-sm text-gray-300">Ready for any smart city with OpenStreetMap API.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;