import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Analyze from './pages/Analyze';
import FullMap from './pages/FullMap';
import Reports from './pages/Reports';
import SiteDetail from './pages/SiteDetail';
import Mitigation from './pages/Mitigation';
import Regulations from './pages/Regulations';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="analyze" element={<Analyze />} />
          <Route path="full-map" element={<FullMap />} />
          <Route path="reports" element={<Reports />} />
          <Route path="site/:id" element={<SiteDetail />} />
          <Route path="mitigation" element={<Mitigation />} />
          <Route path="regulations" element={<Regulations />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
