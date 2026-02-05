import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, LayoutDashboard, Map as MapIcon, FileText, BookOpen, Info, HardHat, Globe } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/', icon: <Shield className="w-5 h-5" />, label: 'Home' },
        { path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
        { path: '/analyze', icon: <MapIcon className="w-5 h-5" />, label: 'Analyze Project' },
        { path: '/full-map', icon: <Globe className="w-5 h-5" />, label: 'City Map View' },
        { path: '/reports', icon: <FileText className="w-5 h-5" />, label: 'Reports' },
        { path: '/mitigation', icon: <HardHat className="w-5 h-5" />, label: 'Mitigation' },
        { path: '/regulations', icon: <BookOpen className="w-5 h-5" />, label: 'Regulations' },
        { path: '/about', icon: <Info className="w-5 h-5" />, label: 'About' },
    ];

    return (
        <div className="w-64 h-screen bg-white/80 backdrop-blur-md border-r border-white/50 shadow-lg flex flex-col fixed left-0 top-0 z-50">
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-2 text-blue-700">
                    <Shield className="w-8 h-8" />
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">CityShield</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Impact Analysis System</p>
            </div>
            
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                                isActive
                                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm'
                                    : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'
                            }`
                        }
                    >
                        {item.icon}
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-white/60">
                    <h4 className="text-sm font-semibold text-blue-800">Need Help?</h4>
                    <p className="text-xs text-blue-600 mt-1">Check the regulations page or ask our AI assistant.</p>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
