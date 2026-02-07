import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Newspaper, CloudRain, CloudSnow, CloudLightning, Wind, Ban, AlertTriangle, RefreshCcw, MapPin } from 'lucide-react';

const SectionHeader = ({ icon: Icon, title, subtitle }) => (
    <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center ring-1 ring-white/60 shadow-sm">
            <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <div>
            <h2 className="text-lg font-bold text-gray-800">{title}</h2>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
    </div>
);

const ListItem = ({ title, url, meta }) => (
    <a href={url} target="_blank" rel="noreferrer" className="block p-3 rounded-xl border border-white/60 bg-white/80 hover:bg-white transition shadow-sm">
        <p className="font-medium text-gray-800">{title}</p>
        {meta && <p className="text-xs text-gray-500 mt-1">{meta}</p>}
    </a>
);

const Regulations = () => {
    const [policyNews, setPolicyNews] = useState({ items: [], loading: true });
    const [localBans, setLocalBans] = useState({ items: [], loading: true, region: 'delhi-ncr' });
    const [location, setLocation] = useState('New Delhi');
    const [locationInput, setLocationInput] = useState('New Delhi');
    const [weatherAlerts, setWeatherAlerts] = useState({ alerts: [], loading: true });
    const [warnings, setWarnings] = useState({ items: [], loading: true });
    const [recent, setRecent] = useState({ items: [], loading: true });

    const fetchPolicyNews = async () => {
        try {
            setPolicyNews(prev => ({ ...prev, loading: true }));
            const q = 'Environmental Protection Act India OR MoEFCC OR CPCB OR DPCC OR CAQM';
            const res = await axios.get(`http://localhost:5000/api/regulations/news?q=${encodeURIComponent(q)}`);
            setPolicyNews({ items: res.data.items || [], loading: false });
        } catch {
            setPolicyNews({ items: [], loading: false });
        }
    };

    const fetchLocalBans = async (region = 'delhi-ncr') => {
        try {
            setLocalBans(prev => ({ ...prev, loading: true }));
            const res = await axios.get(`http://localhost:5000/api/regulations/local-bans?region=${encodeURIComponent(region)}`);
            setLocalBans({ items: res.data.items || [], loading: false, region });
        } catch {
            setLocalBans({ items: [], loading: false, region });
        }
    };

    const fetchWeatherAlerts = async () => {
        try {
            setWeatherAlerts(prev => ({ ...prev, loading: true }));
            const res = await axios.get(`http://localhost:5000/api/regulations/weather-alerts?location=${encodeURIComponent(location)}`);
            setWeatherAlerts({ alerts: res.data.alerts || [], loading: false });
        } catch {
            setWeatherAlerts({ alerts: [], loading: false });
        }
    };
    const fetchWarnings = async () => {
        try {
            setWarnings(prev => ({ ...prev, loading: true }));
            const res = await axios.get(`http://localhost:5000/api/regulations/weather-warnings?location=${encodeURIComponent(location)}`);
            setWarnings({ items: res.data.items || [], loading: false });
        } catch {
            setWarnings({ items: [], loading: false });
        }
    };
    const fetchRecent = async () => {
        try {
            setRecent(prev => ({ ...prev, loading: true }));
            const res = await axios.get(`http://localhost:5000/api/regulations/weather-recent?location=${encodeURIComponent(location)}`);
            setRecent({ items: res.data.items || [], loading: false });
        } catch {
            setRecent({ items: [], loading: false });
        }
    };

    useEffect(() => {
        fetchPolicyNews();
        fetchLocalBans('delhi-ncr');
    }, []);

    useEffect(() => {
        fetchWeatherAlerts();
        fetchWarnings();
        fetchRecent();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location]);

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Regulations</h1>
                    <p className="text-gray-500">Live policy updates, weather alerts, and local construction bans.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Government Policy Updates */}
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-white/60 shadow-md hover:shadow-lg transition">
                    <SectionHeader icon={Newspaper} title="Government Policy Updates" subtitle="MoEFCC, CPCB, DPCC, CAQM" />
                    {policyNews.loading ? (
                        <div className="animate-pulse space-y-3">
                            <div className="h-3 bg-gray-100 rounded"></div>
                            <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {policyNews.items.slice(0, 8).map((n, idx) => (
                                <ListItem key={idx} title={n.title} url={n.url} meta={n.source || n.date} />
                            ))}
                            {policyNews.items.length === 0 && (
                                <div className="text-sm text-gray-500 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" /> No recent headlines found.
                                </div>
                            )}
                        </div>
                    )}
                    <button
                        onClick={fetchPolicyNews}
                        className="mt-4 flex items-center gap-2 px-3 py-2 text-sm border rounded-lg hover:bg-gray-50"
                    >
                        <RefreshCcw className="w-4 h-4" /> Refresh
                    </button>
                </div>

                {/* Weather Alerts */}
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-white/60 shadow-md hover:shadow-lg transition">
                    <SectionHeader icon={CloudRain} title="Weather Alerts" subtitle="High wind or rain that stops work" />
                    <div className="flex items-center gap-2 mb-4">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <input
                            value={locationInput}
                            onChange={(e) => setLocationInput(e.target.value)}
                            placeholder="Enter location (e.g., New Delhi)"
                            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                        />
                        <button
                            onClick={() => setLocation(locationInput)}
                            className="px-3 py-2 text-sm border rounded-lg hover:bg-gray-50"
                        >
                            <RefreshCcw className="w-4 h-4" />
                        </button>
                    </div>
                    {weatherAlerts.loading ? (
                        <div className="animate-pulse space-y-3">
                            <div className="h-3 bg-gray-100 rounded"></div>
                            <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {weatherAlerts.alerts.slice(0, 10).map((a, idx) => (
                                <div key={idx} className="p-3 rounded-lg border border-gray-100 flex items-start gap-3">
                                    {a.type === 'Wind' && <Wind className="w-4 h-4 text-indigo-600 mt-1" />}
                                    {a.type === 'Rain' && <CloudRain className="w-4 h-4 text-blue-600 mt-1" />}
                                    {a.type === 'Snow' && <CloudSnow className="w-4 h-4 text-cyan-600 mt-1" />}
                                    {a.type === 'Thunderstorm' && <CloudLightning className="w-4 h-4 text-amber-600 mt-1" />}
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-800">{a.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(a.time).toLocaleString()}
                                            {a.end && a.end !== a.time ? ` – ${new Date(a.end).toLocaleString()}` : ''} • {a.severity} alert
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {weatherAlerts.alerts.length === 0 && (
                                <div className="text-sm text-gray-500 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" /> No stoppage-level weather in the next 24h.
                                </div>
                            )}
                        </div>
                    )}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Official Warnings</p>
                        {warnings.loading ? (
                            <div className="animate-pulse space-y-2">
                                <div className="h-3 bg-gray-100 rounded"></div>
                                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {warnings.items.slice(0, 6).map((w, i) => (
                                    <a key={i} href={w.url} target="_blank" rel="noreferrer" className="block p-3 rounded-lg hover:bg-gray-50 transition border border-gray-100">
                                        <p className="font-medium text-gray-800">{w.title}</p>
                                        {w.summary && <p className="text-xs text-gray-500 mt-1">{w.summary}</p>}
                                    </a>
                                ))}
                                {warnings.items.length === 0 && (
                                    <p className="text-xs text-gray-500">No official warnings for this country.</p>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Recent Impacts (last 7 days)</p>
                        {recent.loading ? (
                            <div className="animate-pulse space-y-2">
                                <div className="h-3 bg-gray-100 rounded"></div>
                                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {recent.items.slice(0, 6).map((w, i) => (
                                    <div key={i} className="p-3 rounded-lg border border-gray-100">
                                        <p className="font-medium text-gray-800">{w.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {new Date(w.time).toLocaleString()}
                                            {w.end && w.end !== w.time ? ` – ${new Date(w.end).toLocaleString()}` : ''}
                                        </p>
                                    </div>
                                ))}
                                {recent.items.length === 0 && (
                                    <p className="text-xs text-gray-500">No significant impacts recorded in the last week.</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Local Construction Bans (GRAP etc.) */}
                <div className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-white/60 shadow-md hover:shadow-lg transition">
                    <SectionHeader icon={Ban} title="Local Construction Bans" subtitle="E.g., GRAP in Delhi/NCR" />
                    <div className="flex items-center gap-2 mb-4">
                        <select
                            value={localBans.region}
                            onChange={(e) => fetchLocalBans(e.target.value)}
                            className="px-3 py-2 border rounded-lg text-sm"
                        >
                            <option value="delhi-ncr">Delhi/NCR</option>
                            <option value="mumbai">Mumbai</option>
                            <option value="india">India (general)</option>
                        </select>
                        <button
                            onClick={() => fetchLocalBans(localBans.region)}
                            className="px-3 py-2 text-sm border rounded-lg hover:bg-gray-50"
                        >
                            <RefreshCcw className="w-4 h-4" />
                        </button>
                    </div>
                    {localBans.loading ? (
                        <div className="animate-pulse space-y-3">
                            <div className="h-3 bg-gray-100 rounded"></div>
                            <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                            <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {localBans.items.slice(0, 8).map((n, idx) => (
                                <ListItem key={idx} title={n.title} url={n.url} meta={n.source || n.date} />
                            ))}
                            {localBans.items.length === 0 && (
                                <div className="text-sm text-gray-500 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" /> No active bans headlines found.
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Regulations;
