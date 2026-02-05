import React from 'react';
import { AlertTriangle, TrendingUp, Activity, Calendar, ExternalLink, Map as MapIcon, FileText, CheckCircle, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const savedAnalyses = JSON.parse(localStorage.getItem('savedAnalyses') || '[]')
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    // Mock Data for Dashboard
    const stats = [
        { label: 'Total Sites Analyzed', value: String(savedAnalyses.length || 124), icon: <Activity className="text-blue-600" />, color: 'bg-blue-50' },
        { label: 'High Risk Alerts', value: '18', icon: <AlertTriangle className="text-red-600" />, color: 'bg-red-50' },
        { label: 'Avg Impact Score', value: '42', icon: <TrendingUp className="text-green-600" />, color: 'bg-green-50' },
        { label: 'Pending Approvals', value: '7', icon: <Calendar className="text-orange-600" />, color: 'bg-orange-50' },
    ];

    const recentProjects = (savedAnalyses.length
        ? savedAnalyses.map(s => ({
            id: s.id,
            name: s.location,
            type: 'Analysis',
            score: s.score,
            risk: s.riskLevel,
            date: (s.date || '').slice(0, 10)
        }))
        : [
            { id: 1, name: 'Connaught Place Redevelopment', type: 'Commercial', score: 78, risk: 'High', date: '2023-10-24' },
            { id: 2, name: 'Indiranagar Housing Complex', type: 'Residential', score: 35, risk: 'Low', date: '2023-10-23' },
            { id: 3, name: 'Bandra West Metro Station', type: 'Infrastructure', score: 85, risk: 'High', date: '2023-10-22' },
            { id: 4, name: 'Salt IT Lake Park', type: 'Commercial', score: 30, risk: 'Low', date: '2023-10-21' },
        ]);

    const getRiskBadge = (risk) => {
        const colors = {
            High: 'bg-red-100 text-red-700 border-red-200',
            Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
            Low: 'bg-green-100 text-green-700 border-green-200'
        };
        return <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${colors[risk]}`}>{risk}</span>;
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">City Planning Dashboard</h1>
                    <p className="text-gray-500 mt-1">Real-time overview of construction impacts across the city.</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/analyze" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2 shadow-sm">
                        <Activity className="w-4 h-4" /> New Analysis
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition group">
                        <div className={`p-4 rounded-xl ${stat.color} group-hover:scale-110 transition-transform`}>
                            {React.cloneElement(stat.icon, { className: `${stat.icon.props.className} w-6 h-6` })}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">{stat.label}</p>
                            <p className="text-3xl font-bold text-gray-800 mt-0.5">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Trend Analysis Chart (CSS Only) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div>
                        <h2 className="font-bold text-gray-800 flex items-center gap-2 mb-4">
                            <Activity className="w-5 h-5 text-gray-400" /> System Status
                        </h2>
                        <select className="bg-gray-50 border border-gray-200 text-xs rounded-md px-2 py-1 outline-none">
                            <option>Last 6 Months</option>
                            <option>Yearly</option>
                        </select>
                    </div>
                    
                    <div className="flex items-end justify-between h-48 gap-2">
                        {/* May */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '40%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">May</span>
                        </div>
                        {/* Jun */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '55%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Jun</span>
                        </div>
                        {/* Jul */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '70%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Jul</span>
                        </div>
                        {/* Aug */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '45%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Aug</span>
                        </div>
                        {/* Sep */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '80%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Sep</span>
                        </div>
                        {/* Oct */}
                        <div className="flex flex-col items-center gap-2 w-full">
                            <div className="w-full bg-blue-100 rounded-t-sm relative group h-24">
                                <div className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm transition-all group-hover:bg-blue-600" style={{ height: '60%' }}></div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Oct</span>
                        </div>
                    </div>
                </div>

                {/* Recent Analysis Table */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-gray-400" />
                            <h2 className="font-bold text-gray-800">Recent Impact Assessments</h2>
                        </div>
                        <Link to="/reports" className="text-blue-600 text-sm font-semibold hover:text-blue-700 flex items-center gap-1">
                            View Reports <ExternalLink className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                                <tr>
                                    <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Project Name</th>
                                    <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Category</th>
                                    <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Impact Score</th>
                                    <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Risk Level</th>
                                    <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentProjects.map((project) => (
                                    <tr key={project.id} className="hover:bg-blue-50/30 transition group">
                                        <td className="p-4 font-bold text-gray-700">{project.name}</td>
                                        <td className="p-4">
                                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{project.type}</span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono font-bold text-gray-800">{project.score}</span>
                                                <div className="w-16 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                                    <div className={`h-full ${project.risk === 'High' ? 'bg-red-500' : project.risk === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${project.score}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">{getRiskBadge(project.risk)}</td>
                                        <td className="p-4 text-gray-400 font-medium">{project.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
