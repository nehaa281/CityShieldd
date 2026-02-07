import React, { useState } from 'react';
import { Leaf, Wind, Car, Volume2, Users, HardHat, Layers, X } from 'lucide-react';

const Mitigation = () => {
    const [open, setOpen] = useState(false);
    const [category, setCategory] = useState(null);

    const categories = [
        { id: 'air', label: 'Air', desc: 'Dust and emissions control across the site.', icon: <Wind className="w-6 h-6" />, color: 'from-sky-500 to-blue-600' },
        { id: 'traffic', label: 'Traffic', desc: 'Vehicle routing, scheduling, and safety.', icon: <Car className="w-6 h-6" />, color: 'from-amber-500 to-orange-600' },
        { id: 'noise', label: 'Noise', desc: 'Acoustic barriers and quieter operations.', icon: <Volume2 className="w-6 h-6" />, color: 'from-rose-500 to-red-600' },
        { id: 'community', label: 'Community', desc: 'Communication and grievance management.', icon: <Users className="w-6 h-6" />, color: 'from-purple-500 to-indigo-600' },
        { id: 'equipment', label: 'Equipment', desc: 'Low-emission gear and maintenance.', icon: <HardHat className="w-6 h-6" />, color: 'from-emerald-500 to-green-600' },
        { id: 'material', label: 'Material', desc: 'Storage, transport, recycle, low-VOC.', icon: <Layers className="w-6 h-6" />, color: 'from-teal-500 to-cyan-600' },
    ];

    const items = {
        air: [
            { title: 'Anti‑smog guns', desc: 'Fine mist reduces airborne dust at hotspots.' },
            { title: 'Tarpaulin cover', desc: 'Seal debris and loads during storage/transport.' },
            { title: 'Water sprinkling', desc: 'Dampen unpaved areas to prevent re‑suspension.' },
            { title: 'Perimeter mesh', desc: 'Capture stray particles along site boundaries.' },
            { title: 'Emission checks', desc: 'Tune vehicles; fit filters to cut exhaust.' }
        ],
        traffic: [
            { title: 'Traffic marshals', desc: 'Guide vehicles; protect pedestrians at gates.' },
            { title: 'Staggered deliveries', desc: 'Reduce peak congestion and idling times.' },
            { title: 'Signage & routing', desc: 'Clear routes and speed limits for safety.' },
            { title: 'Off‑peak windows', desc: 'Move bulk loads when roads are lighter.' },
            { title: 'Shuttle/carpool', desc: 'Lower trip count and parking pressure.' }
        ],
        noise: [
            { title: 'Acoustic barriers', desc: 'Block and absorb heavy equipment noise.' },
            { title: 'Daytime scheduling', desc: 'Keep high‑noise tasks to permitted hours.' },
            { title: 'Low‑noise models', desc: 'Choose quieter equipment variants.' },
            { title: 'Preventive maintenance', desc: 'Lubrication/repairs reduce mechanical noise.' },
            { title: 'Decibel monitoring', desc: 'Track compliance; catch spikes early.' }
        ],
        community: [
            { title: 'Advance notices', desc: 'Inform neighbors of timings and contacts.' },
            { title: 'Grievance channel', desc: 'Easy way to submit issues for action.' },
            { title: 'Complaint tracking', desc: 'SLA‑based follow‑ups and transparency.' },
            { title: 'Cleanliness drives', desc: 'Regular cleanup of streets near site.' },
            { title: 'Hotline', desc: 'Direct line for urgent concerns.' }
        ],
        equipment: [
            { title: 'Low‑emission gear', desc: 'Cut onsite air pollution at source.' },
            { title: 'Electric/hybrid', desc: 'Lower noise and exhaust emissions.' },
            { title: 'Mufflers/filters', desc: 'Fit suppression on exhaust/intakes.' },
            { title: 'Maintenance logs', desc: 'Ensure parts/filters remain in spec.' },
            { title: 'Idle‑time control', desc: 'Auto shutoff avoids unnecessary fumes.' }
        ],
        material: [
            { title: 'Covered storage', desc: 'Keep dust contained; protect materials.' },
            { title: 'Sealed transport', desc: 'No loose loads; use covers/tarpaulins.' },
            { title: 'Pre‑mix concrete', desc: 'Less onsite handling and dust.' },
            { title: 'Recycle & reuse', desc: 'Divert waste; minimize new material.' },
            { title: 'Low‑VOC paints', desc: 'Reduce harmful fumes during finishing.' }
        ]
    };

    const openOverlay = (id) => {
        setCategory(id);
        setOpen(true);
    };

    const closeOverlay = () => {
        setOpen(false);
        setCategory(null);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mitigation Strategies</h1>
            <p className="text-gray-600 mb-8">Tap a category to view targeted mitigation actions.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                {categories.map(c => (
                    <button
                        key={c.id}
                        onClick={() => openOverlay(c.id)}
                        className={`group p-5 md:p-6 rounded-2xl min-h-28 w-full text-white font-bold flex flex-col items-start gap-2 shadow-md hover:shadow-lg transition bg-gradient-to-br ${c.color} ring-1 ring-white/40`}
                    >
                        <span className="p-2 rounded-xl bg-white/20">{c.icon}</span>
                        <span className="text-lg">{c.label}</span>
                        <span className="text-xs font-normal opacity-90">{c.desc}</span>
                    </button>
                ))}
            </div>
            <div className="hidden bg-gradient-to-br from-sky-500 to-blue-600 from-amber-500 to-orange-600 from-rose-500 to-red-600 from-purple-500 to-indigo-600 from-emerald-500 to-green-600 from-teal-500 to-cyan-600"></div>

            {open && category && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-200">
                        <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
                            <div className="flex items-center gap-3">
                                {category === 'air' && <Leaf className="w-6 h-6 text-sky-600" />}
                                {category === 'traffic' && <Car className="w-6 h-6 text-amber-600" />}
                                {category === 'noise' && <Volume2 className="w-6 h-6 text-rose-600" />}
                                {category === 'community' && <Users className="w-6 h-6 text-indigo-600" />}
                                {category === 'equipment' && <HardHat className="w-6 h-6 text-emerald-600" />}
                                {category === 'material' && <Layers className="w-6 h-6 text-teal-600" />}
                                <h3 className="text-2xl font-bold text-gray-900 capitalize">{category} mitigation</h3>
                            </div>
                            <button onClick={closeOverlay} className="p-2 hover:bg-gray-100 rounded-full transition">
                                <X className="w-6 h-6 text-gray-600" />
                            </button>
                        </div>
                        <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {(items[category] || []).map((m, i) => (
                                <div
                                    key={i}
                                    className={`p-5 md:p-6 rounded-2xl min-h-28 hover:shadow-lg transition ${
                                        category === 'air'
                                            ? 'bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-200'
                                            : category === 'traffic'
                                            ? 'bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200'
                                            : category === 'noise'
                                            ? 'bg-gradient-to-br from-rose-50 to-red-50 border border-rose-200'
                                            : category === 'community'
                                            ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200'
                                            : category === 'equipment'
                                            ? 'bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200'
                                            : category === 'material'
                                            ? 'bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200'
                                            : 'bg-gray-50 border border-gray-200'
                                    }`}
                                >
                                    <div className="text-base font-bold text-gray-800">{m.title}</div>
                                    <div className="text-sm text-gray-600 mt-1">{m.desc}</div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 border-t bg-gray-50 sticky bottom-0">
                            <button
                                onClick={closeOverlay}
                                className="w-full bg-gray-900 text-white py-3.5 rounded-2xl font-bold hover:bg-black transition shadow-md"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid gap-8"></div>
        </div>
    );
};

export default Mitigation;
