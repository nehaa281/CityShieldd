import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Chatbot from '../components/Chatbot';

const MainLayout = () => {
    return (
        <div className="relative flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-[-6rem] right-[-6rem] w-[28rem] h-[28rem] bg-blue-300/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-6rem] left-[-6rem] w-[24rem] h-[24rem] bg-indigo-300/30 rounded-full blur-3xl"></div>
            </div>
            <Sidebar />
            <div className="flex-1 ml-64">
                <main className="p-8">
                    <Outlet />
                </main>
            </div>
            <Chatbot />
        </div>
    );
};

export default MainLayout;
