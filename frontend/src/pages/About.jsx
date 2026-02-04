import React from 'react';
import { Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-3xl mx-auto text-center pt-10">
            <Shield className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About CityShield</h1>
            <p className="text-xl text-gray-600 mb-10">
                CityShield is a smart city initiative designed to bridge the gap between urban development and environmental sustainability.
            </p>

            <div className="text-left space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">The Problem</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Rapid urbanization often leads to unchecked construction, causing severe air pollution, noise disturbances, and safety hazards. 
                        Regulators lack real-time, data-driven tools to assess these impacts *before* projects are approved.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Solution</h2>
                    <p className="text-gray-600 leading-relaxed">
                        We provide an AI-assisted decision support system that evaluates construction proposals against live environmental data and regulatory standards. 
                        Our goal is to enable "Sustainable Development" by identifying risks early and suggesting mitigation measures.
                    </p>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Future Scope</h2>
                    <p className="text-gray-600 leading-relaxed">
                        In the future, CityShield aims to integrate satellite imagery for automated violation detection, IoT sensor networks for real-time site monitoring, and blockchain for transparent approval records.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
