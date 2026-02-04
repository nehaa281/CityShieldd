import React from 'react';
import { BookOpen } from 'lucide-react';

const Regulations = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Regulations & Guidelines</h1>
            
            <div className="prose max-w-none bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4">1. Environmental Protection Act</h3>
                <p className="text-gray-600 mb-6">
                    Construction projects exceeding 20,000 sq. m. must obtain prior Environmental Clearance (EC).
                    Failure to comply can result in project suspension and heavy penalties.
                </p>

                <h3 className="text-xl font-bold text-gray-800 mb-4">2. Construction & Demolition (C&D) Waste Rules</h3>
                <p className="text-gray-600 mb-6">
                    Waste must be segregated into concrete, soil, steel, wood, and plastics.
                    Projects must have a waste management plan submitted to local authorities.
                </p>

                <h3 className="text-xl font-bold text-gray-800 mb-4">3. National Building Code (NBC) Safety Norms</h3>
                <p className="text-gray-600 mb-6">
                    Adherence to fire safety, structural integrity, and worker safety standards is mandatory.
                    Regular audits are required for high-rise constructions.
                </p>

                <h3 className="text-xl font-bold text-gray-800 mb-4">4. Noise Pollution (Regulation and Control) Rules</h3>
                <p className="text-gray-600">
                    Noise levels in residential areas must not exceed 55 dB during the day and 45 dB at night.
                    Construction equipment must meet sound emission standards.
                </p>
            </div>
        </div>
    );
};

export default Regulations;
