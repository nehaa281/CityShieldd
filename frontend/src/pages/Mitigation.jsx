import React from 'react';
import { HardHat, Leaf, VolumeX, ShieldCheck } from 'lucide-react';

const Mitigation = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mitigation Strategies</h1>
            <p className="text-gray-600 mb-8">Comprehensive guide to reducing construction impact across key environmental factors.</p>

            <div className="grid gap-8">
                {/* Air Quality */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Leaf className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Air Quality Management</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> Install anti-smog guns for continuous dust suppression.</li>
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> Cover debris and raw materials with tarpaulin sheets.</li>
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> Regularly sprinkle water on unpaved roads within the site.</li>
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> Use green mesh screens around the construction perimeter.</li>
                    </ul>
                </div>

                {/* Noise Pollution */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                            <VolumeX className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Noise Control</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex gap-2"><span className="text-orange-500 font-bold">•</span> Schedule high-noise activities (drilling, piling) during daytime only.</li>
                        <li className="flex gap-2"><span className="text-orange-500 font-bold">•</span> Install acoustic barriers or noise shields around heavy machinery.</li>
                        <li className="flex gap-2"><span className="text-orange-500 font-bold">•</span> Ensure all equipment is well-maintained and lubricated to reduce friction noise.</li>
                    </ul>
                </div>

                {/* Safety */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">Safety & Compliance</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex gap-2"><span className="text-red-500 font-bold">•</span> Establish a clear buffer zone between the site and public areas.</li>
                        <li className="flex gap-2"><span className="text-red-500 font-bold">•</span> Mandatory PPE (helmets, vests) for all on-site personnel.</li>
                        <li className="flex gap-2"><span className="text-red-500 font-bold">•</span> Display emergency contact numbers and hazard signs prominently.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Mitigation;
