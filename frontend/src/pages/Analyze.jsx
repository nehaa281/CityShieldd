import React, { useState } from 'react';
import axios from 'axios';
import {
  Shield, Wind, Volume2, Car, HardHat, AlertTriangle, CheckCircle, Hammer,
  Plus, X, Clock, Calendar, Users, MapPin, Layers, Zap, AlertCircle, Download, Save
} from 'lucide-react';
import ImpactMap from '../components/ImpactMap';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Analyze = () => {
  // ─── FORM STATES ─────────────────────────────────────────────────────────────
  const [locationInput, setLocationInput] = useState('');
  const [projectType, setProjectType] = useState('Residential');
  const [projectSize, setProjectSize] = useState('Medium');
  const [durationMonths, setDurationMonths] = useState('');
  const [areaSqm, setAreaSqm] = useState('');
  const [timing, setTiming] = useState('day');
  const [season, setSeason] = useState('summer');
  const [populationDensity, setPopulationDensity] = useState('medium');

  const [nearSensitiveArea, setNearSensitiveArea] = useState([]);
  const [mitigationMeasures, setMitigationMeasures] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);

  // Analysis / UI states
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mapCenter, setMapCenter] = useState([28.6139, 77.2090]);
  const [errorMsg, setErrorMsg] = useState('');
  const [showResultsOverlay, setShowResultsOverlay] = useState(false);

  // Modals
  const [showSensitiveModal, setShowSensitiveModal] = useState(false);
  const [showMitigationModal, setShowMitigationModal] = useState(false);
  const [showEquipmentModal, setShowEquipmentModal] = useState(false);

  // ─── OPTIONS ─────────────────────────────────────────────────────────────────
  const projectTypes = ['Residential', 'Commercial', 'Industrial', 'Infrastructure'];

  const sensitiveAreasOptions = [
    { id: 'hospital', name: 'Hospital' },
    { id: 'school', name: 'School / College' },
    { id: 'residential', name: 'Residential Area' },
    { id: 'religious', name: 'Religious Place' },
    { id: 'commercial', name: 'Commercial Zone' },
    { id: 'park', name: 'Public Park' },
  ];

  const mitigationOptions = [
    { id: 'dust-suppression', name: 'Dust Suppression System' },
    { id: 'water-sprinklers', name: 'Water Sprinklers' },
    { id: 'covered-storage', name: 'Covered Material Storage' },
    { id: 'low-emission-vehicles', name: 'Low-Emission Vehicles' },
    { id: 'green-practices', name: 'Green Construction Practices' },
    { id: 'noise-barriers', name: 'Noise Barriers' },
    { id: 'off-peak-delivery', name: 'Off-Peak Delivery' },
    { id: 'traffic-management', name: 'Traffic Management Personnel' },
  ];

  const equipmentOptions = [
    { id: 'excavator', name: 'Excavator', icon: '🚜', noise: 85, airPollution: 'high', dust: 'very_high' },
    { id: 'concrete-mixer', name: 'Concrete Mixer', icon: '🔄', noise: 75, airPollution: 'medium', dust: 'high' },
    { id: 'jackhammer', name: 'Jackhammer', icon: '🔨', noise: 100, airPollution: 'low', dust: 'medium' },
    { id: 'tower-crane', name: 'Tower Crane', icon: '🏗️', noise: 70, airPollution: 'low', dust: 'low' },
    { id: 'bulldozer', name: 'Bulldozer', icon: '🚧', noise: 90, airPollution: 'high', dust: 'very_high' },
    { id: 'concrete-pump', name: 'Concrete Pump', icon: '⚙️', noise: 72, airPollution: 'medium', dust: 'low' },
    { id: 'pile-driver', name: 'Pile Driver', icon: '🔩', noise: 95, airPollution: 'medium', dust: 'medium' },
    { id: 'compactor', name: 'Compactor', icon: '📦', noise: 80, airPollution: 'medium', dust: 'high' },
    { id: 'grader', name: 'Motor Grader', icon: '🛤️', noise: 85, airPollution: 'high', dust: 'high' },
    { id: 'loader', name: 'Front Loader', icon: '🚛', noise: 82, airPollution: 'high', dust: 'high' },
  ];

  // ─── HELPERS ─────────────────────────────────────────────────────────────────
  const toggleItem = (arr, setArr, id) => {
    setArr(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const getRiskColor = (risk) => {
    if (risk === 'High' || risk === 'Very High') return 'text-red-600';
    if (risk === 'Medium') return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRiskBg = (risk) => {
    if (risk === 'High' || risk === 'Very High') return 'bg-red-50 border-red-500';
    if (risk === 'Medium') return 'bg-yellow-50 border-yellow-500';
    return 'bg-green-50 border-green-500';
  };

  // ─── SUBMIT HANDLER ──────────────────────────────────────────────────────────
  const handleAnalyze = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    if (!locationInput.trim()) {
      setErrorMsg('Location is required');
      setLoading(false);
      return;
    }

    const payload = {
      location: locationInput.trim(),
      projectType,
      projectSize,
      duration: durationMonths ? Number(durationMonths) : undefined,
      area: areaSqm ? Number(areaSqm) : undefined,
      timing,
      season,
      populationDensity,
      nearSensitiveArea,
      mitigationMeasures,
      equipment: selectedEquipment.map(id => {
        const eq = equipmentOptions.find(e => e.id === id);
        return eq ? { id: eq.id, specs: { noise: eq.noise, airPollution: eq.airPollution, dust: eq.dust } } : null;
      }).filter(Boolean),
    };

    try {
      const res = await axios.post('http://localhost:5000/api/analyze', payload, { timeout: 15000 });
      setAnalysisResult(res.data);
      setShowResultsOverlay(true);

      if (res.data.coordinates) {
        setMapCenter([res.data.coordinates.lat, res.data.coordinates.lng]);
      }
    } catch (err) {
      console.error('Analysis failed:', err);
      setErrorMsg(err.response?.data?.error || 'Failed to connect to backend. Is the server running?');
      const sample = {
        location: locationInput.trim(),
        score: 49,
        riskLevel: 'Medium',
        breakdown: {
          airQuality: 52,
          noise: 58,
          traffic: 47,
          safety: 50,
          construction: 39
        },
        mitigations: [
          'Dust suppression',
          'Noise barriers'
        ],
        coordinates: { lat: 28.6139, lng: 77.2090 }
      };
      setAnalysisResult(sample);
      setMapCenter([sample.coordinates.lat, sample.coordinates.lng]);
      setShowResultsOverlay(true);
    } finally {
      setLoading(false);
    }
  };

  const closeOverlay = () => setShowResultsOverlay(false);

  const saveResults = () => {
    if (!analysisResult) return;
    const saved = JSON.parse(localStorage.getItem('savedAnalyses') || '[]');
    saved.push({
      id: Date.now(),
      date: new Date().toISOString(),
      location: analysisResult.location || locationInput,
      score: analysisResult.score,
      riskLevel: analysisResult.riskLevel,
      fullResult: analysisResult
    });
    localStorage.setItem('savedAnalyses', JSON.stringify(saved));
    alert("Analysis saved! You can view it in Dashboard or Reports.");
  };

  const downloadResults = () => {
  if (!analysisResult) return;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let y = 30;
  let pageNum = 1;

  const ensureSpace = (space = 20) => {
    if (y + space > pageHeight - 20) {
      addFooter(pageNum);
      doc.addPage();
      pageNum++;
      addHeader();
      y = 35;
    }
  };

  // ─── Header ─────────────────────────────────────────────
  const addHeader = () => {
    doc.setFontSize(18);
    doc.setTextColor(0, 102, 204);
    doc.setFont("helvetica", "bold");
    doc.text("CityShield – Construction Impact Analyzer", pageWidth / 2, 15, { align: "center" });

    doc.setFontSize(11);
    doc.setTextColor(80);
    doc.setFont("helvetica", "normal");
    doc.text(
      "Environmental & Carbon Readiness Assessment Report",
      pageWidth / 2,
      22,
      { align: "center" }
    );

    doc.setDrawColor(180);
    doc.line(margin, 26, pageWidth - margin, 26);
  };

  // ─── Footer ─────────────────────────────────────────────
  const addFooter = (num) => {
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(`Page ${num}`, margin, pageHeight - 10);
    doc.text(
      "Confidential – For Planning & Readiness Assessment Only",
      pageWidth - margin,
      pageHeight - 10,
      { align: "right" }
    );
  };

  addHeader();

  // ─── 1. Project Metadata ────────────────────────────────
  ensureSpace(60);
  doc.setFontSize(14).setFont("helvetica", "bold").setTextColor(0);
  doc.text("1. Project Assessment Details", margin, y);
  y += 10;

  doc.setFontSize(11).setFont("helvetica", "normal");

  const reportId = `CS-${Date.now().toString(36).slice(-8).toUpperCase()}-${Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")}`;

  [
    ["Report ID", reportId],
    ["Assessment Date", new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })],
    ["Project Location", analysisResult.location || locationInput || "Not specified"],
    ["Coordinates", analysisResult.coordinates ? `${analysisResult.coordinates.lat.toFixed(5)}, ${analysisResult.coordinates.lng.toFixed(5)}` : "N/A"],
    ["Project Type", projectType || "N/A"],
    ["Project Scale", projectSize || "N/A"],
  ].forEach(([k, v]) => {
    doc.text(`${k}:`, margin + 5, y);
    doc.text(v, margin + 65, y);
    y += 7;
  });

  y += 8;

  // ─── 2. Executive Summary ───────────────────────────────
  ensureSpace(60);
  doc.setFontSize(14).setFont("helvetica", "bold");
  doc.text("2. Executive Summary", margin, y);
  y += 10;

  doc.setFontSize(11).setFont("helvetica", "normal");

  const crs = analysisResult.carbonReadiness?.carbonReadinessScore ?? "—";
  const summary = [
    `This report evaluates the environmental impact and carbon readiness of the proposed ${projectType?.toLowerCase()} project at ${analysisResult.location || locationInput}.`,
    "",
    `Environmental Risk Score: ${analysisResult.score}/100 (${analysisResult.riskLevel})`,
    `Carbon Readiness Score: ${crs}/100 (${analysisResult.carbonReadiness?.carbonReadinessLevel || "—"})`,
    "",
    crs >= 60
      ? "The project shows reasonable alignment with low-carbon construction practices. Further mitigation can strengthen eligibility for sustainability incentives."
      : "The project currently demonstrates limited carbon readiness. Targeted mitigation measures are strongly recommended before pursuing sustainability benefits."
  ];

  summary.forEach(t => {
    ensureSpace(12);
    doc.text(t, margin + 5, y, { maxWidth: pageWidth - margin * 2, lineHeightFactor: 1.4 });
    y += t ? 7 : 4;
  });

  y += 8;

  // ─── 3. Project Inputs ─────────────────────────────────
  ensureSpace(70);
  doc.setFontSize(13).setFont("helvetica", "bold");
  doc.text("3. Project Inputs & Assumptions", margin, y);
  y += 8;

  autoTable(doc, {
    startY: y,
    head: [["Parameter", "Value"]],
    body: [
      ["Duration", durationMonths ? `${durationMonths} months` : "Not specified"],
      ["Area", areaSqm ? `${areaSqm} sq m` : "Not specified"],
      ["Work Timing", timing || "—"],
      ["Season", season || "—"],
      ["Population Density", populationDensity || "—"],
      ["Nearby Sensitive Areas", nearSensitiveArea.length ? nearSensitiveArea.join(", ") : "None"],
      ["Equipment Count", selectedEquipment.length],
      ["Mitigation Measures Applied", mitigationMeasures.length],
    ],
    theme: "grid",
    margin: { left: margin, right: margin },
    styles: { fontSize: 10 },
    headStyles: { fillColor: [220, 230, 241] },
  });

  y = doc.lastAutoTable.finalY + 12;

  // ─── 4. Environmental Impact Breakdown ─────────────────
  ensureSpace(70);
  doc.setFontSize(13).setFont("helvetica", "bold");
  doc.text("4. Environmental Impact Breakdown", margin, y);
  y += 8;

  autoTable(doc, {
    startY: y,
    head: [["Category", "Score (/100)", "Interpretation"]],
    body: [
      ["Air Quality", analysisResult.breakdown.airQuality, "Lower is better"],
      ["Noise", analysisResult.breakdown.noise, "Lower is better"],
      ["Traffic", analysisResult.breakdown.traffic, "Lower is better"],
      ["Safety", analysisResult.breakdown.safety, "Higher is better"],
      ["Construction", analysisResult.breakdown.construction, "Higher is better"],
    ],
    theme: "striped",
    margin: { left: margin, right: margin },
    styles: { fontSize: 10 },
  });

  y = doc.lastAutoTable.finalY + 12;

  // ─── 5. Carbon Readiness Calculation ───────────────────
  ensureSpace(80);
  doc.setFontSize(13).setFont("helvetica", "bold");
  doc.text("5. Carbon Readiness Assessment", margin, y);
  y += 8;

  const d = analysisResult.carbonReadiness.details || {};
  [
    `Baseline Readiness = 100 - Risk Score = ${d.baseline}`,
    `Mitigation Bonus = +${d.mitigationBonus}`,
    `Carbon Penalties = -${d.penalty}`,
    "",
    `Final Carbon Readiness Score = ${crs}/100`,
    `Readiness Level: ${analysisResult.carbonReadiness.carbonReadinessLevel}`,
  ].forEach(line => {
    ensureSpace(10);
    doc.text(line, margin + 5, y);
    y += 7;
  });

  y += 6;

  // ─── 5A. CRS IMPROVEMENT ADVISORY (NEW) ─────────────────
  ensureSpace(70);
  doc.setFontSize(12).setFont("helvetica", "bold");
  doc.text("5A. Carbon Readiness Improvement Advisory", margin, y);
  y += 8;

  doc.setFontSize(11).setFont("helvetica", "normal");
  [
    "• Transition remaining machinery to low-emission or electric alternatives (+10 to +15 CRS).",
    "• Implement stricter dust suppression and covered material storage (+8 to +12 CRS).",
    "• Optimize work scheduling to avoid night-only operations (+5 to +8 CRS).",
    "• Introduce traffic and logistics optimization plans (+7 CRS).",
    "• Re-evaluate carbon readiness after applying 2–3 high-impact mitigations."
  ].forEach(t => {
    ensureSpace(10);
    doc.text(t, margin + 5, y, { maxWidth: pageWidth - margin * 2 });
    y += 7;
  });

  y += 8;

  // ─── 6. Disclaimer ─────────────────────────────────────
  ensureSpace(60);
  doc.setFontSize(10).setTextColor(110);
  doc.text("Disclaimer & Scope", margin, y);
  y += 7;

  [
    "This report is generated by CityShield as a decision-support and carbon-readiness assessment tool.",
    "It does not constitute official carbon credit issuance, regulatory approval, or certification.",
    "Results are based on declared inputs, estimation logic, and publicly available environmental data.",
    "Users must verify findings with authorized agencies and comply with applicable regulations."
  ].forEach(t => {
    ensureSpace(8);
    doc.text(t, margin + 5, y, { maxWidth: pageWidth - margin * 2 });
    y += 6;
  });

  addFooter(pageNum);
  doc.save(`CityShield_${projectType}_Carbon_Readiness_Report.pdf`);
};

  const showSampleOverlay = () => {
    const sample = {
      location: 'New Delhi',
      score: 49,
      riskLevel: 'Medium',
      breakdown: {
        airQuality: 52,
        noise: 58,
        traffic: 47,
        safety: 50,
        construction: 39
      },
      mitigations: [
        'Dust suppression',
        'Noise barriers'
      ],
      coordinates: { lat: 28.6139, lng: 77.2090 }
    };
    setAnalysisResult(sample);
    setMapCenter([sample.coordinates.lat, sample.coordinates.lng]);
    setShowResultsOverlay(true);
  };

  // ─── RENDER ──────────────────────────────────────────────────────────────────
  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 p-4 lg:p-6 bg-gray-50 overflow-hidden">
      {/* LEFT: FORM + RESULTS */}
      <div className="w-full lg:w-5/12 flex flex-col gap-6 overflow-y-auto pr-0 lg:pr-4 custom-scrollbar">
        {/* FORM CARD */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200/80 p-6 lg:p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Shield className="w-7 h-7 text-blue-600" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">Construction Impact Simulator</h2>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg flex items-start gap-3">
              <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleAnalyze} className="space-y-6">
            {/* Location */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" /> Location <span className="text-red-500 text-xs">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Gurugram Sector 45, Delhi"
                className={`w-full px-5 py-3.5 border ${!locationInput.trim() && errorMsg ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none`}
                value={locationInput}
                onChange={e => setLocationInput(e.target.value)}
                required
              />
              {!locationInput.trim() && errorMsg && (
                <p className="mt-1.5 text-sm text-red-600">Please enter a location</p>
              )}
            </div>

            {/* Project Type & Scale */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Project Type</label>
                <select
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none bg-white"
                  value={projectType}
                  onChange={e => setProjectType(e.target.value)}
                >
                  {projectTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Project Scale</label>
                <select
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none bg-white"
                  value={projectSize}
                  onChange={e => setProjectSize(e.target.value)}
                >
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>
              </div>
            </div>

            {/* Duration & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (months)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 18"
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={durationMonths}
                  onChange={e => setDurationMonths(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Area (sq m)</label>
                <input
                  type="number"
                  min="100"
                  placeholder="e.g. 15000"
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  value={areaSqm}
                  onChange={e => setAreaSqm(e.target.value)}
                />
              </div>
            </div>

            {/* Timing & Season */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Clock size={18} className="text-indigo-600" /> Work Timing
                </label>
                <select
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none bg-white"
                  value={timing}
                  onChange={e => setTiming(e.target.value)}
                >
                  <option value="day">Day Only (6AM–6PM)</option>
                  <option value="night">Night Only</option>
                  <option value="mixed">24/7 Operations</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar size={18} className="text-teal-600" /> Season
                </label>
                <select
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none bg-white"
                  value={season}
                  onChange={e => setSeason(e.target.value)}
                >
                  <option value="summer">Summer</option>
                  <option value="monsoon">Monsoon</option>
                  <option value="winter">Winter</option>
                </select>
              </div>
            </div>

            {/* Population Density */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Users size={18} className="text-amber-600" /> Population Density
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['low', 'medium', 'high'].map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setPopulationDensity(d)}
                    className={`py-3 px-4 rounded-xl border font-medium transition-all text-center ${populationDensity === d
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                      }`}
                  >
                    {d.charAt(0).toUpperCase() + d.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Sensitive Areas */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <AlertTriangle size={18} className="text-rose-600" /> Nearby Sensitive Areas
              </label>
              <div className="flex flex-wrap gap-2.5 mb-3 min-h-[2.75rem] bg-gray-50 p-3 rounded-xl border border-gray-200">
                {nearSensitiveArea.length === 0 ? (
                  <span className="text-gray-400 text-sm italic self-center">None selected</span>
                ) : (
                  nearSensitiveArea.map(id => {
                    const a = sensitiveAreasOptions.find(x => x.id === id);
                    return (
                      <span
                        key={id}
                        className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-sm"
                      >
                        {a?.name}
                        <X
                          size={16}
                          className="cursor-pointer hover:text-amber-950 transition-colors"
                          onClick={() => toggleItem(nearSensitiveArea, setNearSensitiveArea, id)}
                        />
                      </span>
                    );
                  })
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowSensitiveModal(true)}
                className="text-amber-600 hover:text-amber-800 text-sm font-medium flex items-center gap-1.5 transition-colors"
              >
                <Plus size={18} /> Add Area
              </button>
            </div>

            {/* Mitigation Measures */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Zap size={18} className="text-emerald-600" /> Mitigation Measures
              </label>
              <div className="flex flex-wrap gap-2.5 mb-3 min-h-[2.75rem] bg-gray-50 p-3 rounded-xl border border-gray-200">
                {mitigationMeasures.length === 0 ? (
                  <span className="text-gray-400 text-sm italic self-center">None selected</span>
                ) : (
                  mitigationMeasures.map(id => {
                    const m = mitigationOptions.find(x => x.id === id);
                    return (
                      <span
                        key={id}
                        className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-sm"
                      >
                        {m?.name}
                        <X
                          size={16}
                          className="cursor-pointer hover:text-green-950 transition-colors"
                          onClick={() => toggleItem(mitigationMeasures, setMitigationMeasures, id)}
                        />
                      </span>
                    );
                  })
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowMitigationModal(true)}
                className="text-emerald-600 hover:text-emerald-800 text-sm font-medium flex items-center gap-1.5 transition-colors"
              >
                <Plus size={18} /> Add Mitigation
              </button>
            </div>

            {/* Equipment */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <Layers size={18} className="text-violet-600" /> Equipment Used
              </label>
              <div className="flex flex-wrap gap-2.5 mb-3 min-h-[2.75rem] bg-gray-50 p-3 rounded-xl border border-gray-200">
                {selectedEquipment.length === 0 ? (
                  <span className="text-gray-400 text-sm italic self-center">None selected</span>
                ) : (
                  selectedEquipment.map(id => {
                    const eq = equipmentOptions.find(e => e.id === id);
                    return (
                      <span
                        key={id}
                        className="bg-violet-100 text-violet-800 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-sm"
                      >
                        {eq?.icon} {eq?.name}
                        <X
                          size={16}
                          className="cursor-pointer hover:text-violet-950 transition-colors"
                          onClick={() => toggleItem(selectedEquipment, setSelectedEquipment, id)}
                        />
                      </span>
                    );
                  })
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowEquipmentModal(true)}
                className="text-violet-600 hover:text-violet-800 text-sm font-medium flex items-center gap-1.5 transition-colors"
              >
                <Plus size={18} /> Add Equipment
              </button>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading || !locationInput.trim()}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-3 transform hover:scale-[1.02] active:scale-95 ${loading || !locationInput.trim()
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
                }`}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Analyzing Impact...
                </>
              ) : (
                <>
                  <Zap size={22} /> Run Full Impact Analysis
                </>
              )}
            </button>
            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={showSampleOverlay}
                className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition"
              >
                Preview Overlay
              </button>
            </div>
          </form>
        </div>

        {/* RESULTS SECTION (hidden when overlay is open) */}
        {!showResultsOverlay && analysisResult && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200/80 p-7 lg:p-8 space-y-8 animate-fade-in-up">
            {/* OVERALL SCORE CARD */}
            <div className={`p-8 rounded-2xl border-l-8 shadow-lg ${getRiskBg(analysisResult.riskLevel)}`}>
              <p className="text-base font-semibold uppercase tracking-wider text-gray-700 mb-3">Overall Impact Score</p>
              <div className="flex items-baseline gap-5">
                <span className="text-7xl font-extrabold text-gray-900 drop-shadow-sm">{analysisResult.score ?? '—'}</span>
                <span className="text-4xl text-gray-500 font-medium">/ 100</span>
              </div>
              <div className={`mt-4 text-3xl font-bold ${getRiskColor(analysisResult.riskLevel)}`}>
                {analysisResult.riskLevel} Risk Level
              </div>
              <div className="mt-6 h-5 bg-gray-200/80 rounded-full overflow-hidden shadow-inner">
                <div
                  className={`h-full transition-all duration-1000 ease-out ${analysisResult.riskLevel?.includes('High') ? 'bg-red-600' :
                    analysisResult.riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-green-600'
                    }`}
                  style={{ width: `${Math.min(100, analysisResult.score ?? 0)}%` }}
                />
              </div>
            </div>

            {/* BREAKDOWN GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
              {[
                { Icon: Wind, label: 'Air Quality', key: 'airQuality', color: 'text-blue-600' },
                { Icon: Volume2, label: 'Noise', key: 'noise', color: 'text-purple-600' },
                { Icon: Car, label: 'Traffic', key: 'traffic', color: 'text-orange-600' },
                { Icon: HardHat, label: 'Safety', key: 'safety', color: 'text-yellow-600' },
                { Icon: Hammer, label: 'Construction', key: 'construction', color: 'text-indigo-600' },
              ].map(({ Icon, label, key, color }) => (
                <div
                  key={key}
                  className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 text-center hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                >
                  <Icon className={`w-10 h-10 mx-auto mb-4 ${color}`} strokeWidth={1.8} />
                  <div className="text-sm font-medium text-gray-600 mb-2">{label}</div>
                  <div className="text-4xl font-bold text-gray-900">
                    {analysisResult.breakdown?.[key] ?? '—'}
                  </div>
                </div>
              ))}
            </div>

            {/* MITIGATIONS */}
            {analysisResult.mitigations?.length > 0 && (
              <div className="bg-gradient-to-br from-green-50 via-white to-green-50 p-7 rounded-2xl border border-green-100 shadow-inner">
                <h3 className="text-xl font-bold text-green-800 mb-5 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7" /> Recommended Actions
                </h3>
                <ul className="space-y-4">
                  {analysisResult.mitigations.map((m, i) => (
                    <li
                      key={i}
                      className="flex gap-4 items-start bg-white p-5 rounded-xl shadow-sm border border-green-50 hover:border-green-200 transition-colors"
                    >
                      <span className="text-green-600 text-2xl mt-1 flex-shrink-0">✓</span>
                      <span className="text-gray-800 leading-relaxed text-base">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* LOADING STATE */}
        {loading && !analysisResult && (
          <div className="text-center py-16 bg-white rounded-2xl shadow border border-gray-200">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-6"></div>
            <p className="text-lg font-medium text-gray-700">Running advanced impact simulation...</p>
            <p className="text-sm text-gray-500 mt-2">This may take a few seconds</p>
          </div>
        )}
      </div>

      {/* RIGHT: MAP */}
      <div className="hidden lg:block w-7/12 rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-gray-100 relative">
        <ImpactMap
          coordinates={mapCenter ? { lat: mapCenter[0], lng: mapCenter[1] } : null}
          score={analysisResult?.score}
          details={analysisResult ? {
            'Risk Level': analysisResult.riskLevel,
            'Air Quality': analysisResult.breakdown?.airQuality,
            'Noise Level': analysisResult.breakdown?.noise,
            'Overall': analysisResult.score
          } : null}
        />
      </div>

      {/* RESULTS OVERLAY */}
      {showResultsOverlay && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]">
          <div className="bg-white rounded-3xl w-[92%] max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl border border-gray-200">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900">Impact Analysis Result</h2>
              <button
                onClick={closeOverlay}
                className="p-2 hover:bg-gray-100 rounded-full transition"
                aria-label="Close results"
              >
                <X size={28} className="text-gray-600 hover:text-gray-900" />
              </button>
            </div>
            <div className="p-8 space-y-8">
              <div className="text-gray-600 text-lg">
                Location: <strong>{analysisResult?.location || locationInput || 'N/A'}</strong>
              </div>
              <div>
                <div className="flex items-baseline justify-center gap-3">
                  <div className="text-6xl font-extrabold text-gray-900">{analysisResult?.score ?? '—'}</div>
                  <div className="text-2xl text-gray-500 font-medium">/100</div>
                  <div className={`text-xl font-bold ${getRiskColor(analysisResult?.riskLevel)} flex items-center gap-2`}>
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${analysisResult?.riskLevel?.includes('High') ? 'bg-red-600' :
                      analysisResult?.riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-green-600'
                      }`}></span>
                    {analysisResult?.riskLevel ?? '—'}
                  </div>
                </div>
                <div className="mt-6 h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                  <div
                    className={`h-full transition-all duration-700 ease-out ${analysisResult?.riskLevel?.includes('High') ? 'bg-red-600' :
                      analysisResult?.riskLevel === 'Medium' ? 'bg-yellow-500' : 'bg-green-600'
                      }`}
                    style={{ width: `${Math.min(100, analysisResult?.score ?? 0)}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { Icon: Wind, label: 'Air Quality', key: 'airQuality', color: 'text-blue-600' },
                  { Icon: Volume2, label: 'Noise', key: 'noise', color: 'text-purple-600' },
                  { Icon: Car, label: 'Traffic', key: 'traffic', color: 'text-orange-600' },
                  { Icon: HardHat, label: 'Safety', key: 'safety', color: 'text-yellow-600' },
                  { Icon: Hammer, label: 'Construction', key: 'construction', color: 'text-indigo-600' },
                ].map(({ Icon, label, key, color }) => {
                  const val = Number(analysisResult?.breakdown?.[key] ?? 0);
                  return (
                    <div key={key} className="p-5 rounded-2xl border border-gray-200 bg-gray-50">
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className={`w-6 h-6 ${color}`} />
                        <div className="text-sm font-medium text-gray-700">{label}</div>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <div className="text-3xl font-bold text-gray-900">{analysisResult?.breakdown?.[key] ?? '—'}</div>
                        <div className="text-sm text-gray-500">/100</div>
                      </div>
                      <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600"
                          style={{ width: `${Math.min(100, isNaN(val) ? 0 : val)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Project Type</div>
                  <div className="text-base font-semibold text-gray-900">{projectType}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Project Scale</div>
                  <div className="text-base font-semibold text-gray-900">{projectSize}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Duration (months)</div>
                  <div className="text-base font-semibold text-gray-900">{durationMonths || '—'}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Area (sq m)</div>
                  <div className="text-base font-semibold text-gray-900">{areaSqm || '—'}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Work Timing</div>
                  <div className="text-base font-semibold text-gray-900">{timing}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Season</div>
                  <div className="text-base font-semibold text-gray-900">{season}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Population Density</div>
                  <div className="text-base font-semibold text-gray-900">{populationDensity}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Sensitive Areas</div>
                  <div className="text-base font-semibold text-gray-900">{nearSensitiveArea.length || 0}</div>
                </div>
                <div className="p-5 rounded-2xl border border-gray-200 bg-white">
                  <div className="text-sm text-gray-500">Equipment Selected</div>
                  <div className="text-base font-semibold text-gray-900">{selectedEquipment.length || 0}</div>
                </div>
                {/* ─── CARBON READINESS SECTION ──────────────────────────────────────── */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <Zap className="w-7 h-7 text-emerald-600" /> Carbon Readiness Score
                  </h3>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-5">
                    <div className="text-6xl font-extrabold text-emerald-700">
                      {analysisResult?.carbonReadiness?.carbonReadinessScore ?? '—'}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-800">
                        / 100
                      </div>
                      <div className={`text-xl font-semibold mt-1 ${analysisResult?.carbonReadiness?.carbonReadinessScore >= 80 ? 'text-emerald-600' :
                        analysisResult?.carbonReadiness?.carbonReadinessScore >= 60 ? 'text-teal-600' :
                          analysisResult?.carbonReadiness?.carbonReadinessScore >= 40 ? 'text-amber-600' :
                            'text-rose-600'
                        }`}>
                        {analysisResult?.carbonReadiness?.carbonReadinessLevel ?? '—'}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    This score indicates how prepared your project is for carbon-credit eligibility
                    or sustainability certifications. It rewards effective mitigation actions
                    (like dust control and low-emission equipment) while applying penalties
                    for carbon-intensive choices (industrial type, night work, many heavy machines).
                  </p>
                </div>
              </div>
              {analysisResult?.mitigations?.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Recommended Actions</h3>
                  <ul className="space-y-2">
                    {analysisResult?.mitigations.map((m, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="text-green-600 text-xl mt-0.5">✓</span>
                        <span className="text-gray-800">{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={saveResults}
                  className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center gap-3 shadow-md"
                >
                  <Save size={22} /> Save
                </button>
                <button
                  onClick={downloadResults}
                  className="flex-1 bg-indigo-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-3 shadow-md"
                >
                  <Download size={22} /> Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODALS ──────────────────────────────────────────────────────────────── */}
      {showSensitiveModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-2xl font-bold text-gray-900">Nearby Sensitive Areas</h3>
              <button
                onClick={() => setShowSensitiveModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X size={28} className="text-gray-600 hover:text-gray-900" />
              </button>
            </div>
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sensitiveAreasOptions.map(area => (
                <button
                  key={area.id}
                  onClick={() => toggleItem(nearSensitiveArea, setNearSensitiveArea, area.id)}
                  className={`p-6 rounded-2xl border text-left transition-all hover:shadow-lg ${nearSensitiveArea.includes(area.id)
                    ? 'bg-amber-50 border-amber-400 shadow-sm'
                    : 'border-gray-200 hover:border-amber-300 hover:bg-amber-50/30'
                    }`}
                >
                  <div className="text-lg font-semibold">{area.name}</div>
                </button>
              ))}
            </div>
            <div className="p-6 border-t bg-gray-50">
              <button
                onClick={() => setShowSensitiveModal(false)}
                className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-amber-700 transition shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showMitigationModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-2xl font-bold text-gray-900">Mitigation Measures</h3>
              <button
                onClick={() => setShowMitigationModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X size={28} className="text-gray-600 hover:text-gray-900" />
              </button>
            </div>
            <div className="p-8 space-y-4">
              {mitigationOptions.map(m => (
                <button
                  key={m.id}
                  onClick={() => toggleItem(mitigationMeasures, setMitigationMeasures, m.id)}
                  className={`w-full p-6 rounded-2xl border text-left transition-all hover:shadow-lg ${mitigationMeasures.includes(m.id)
                    ? 'bg-green-50 border-green-400 shadow-sm'
                    : 'border-gray-200 hover:border-green-300 hover:bg-green-50/30'
                    }`}
                >
                  <div className="text-lg font-semibold">{m.name}</div>
                </button>
              ))}
            </div>
            <div className="p-6 border-t bg-gray-50">
              <button
                onClick={() => setShowMitigationModal(false)}
                className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-700 transition shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showEquipmentModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-2xl font-bold text-gray-900">Select Equipment</h3>
              <button
                onClick={() => setShowEquipmentModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X size={28} className="text-gray-600 hover:text-gray-900" />
              </button>
            </div>
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {equipmentOptions.map(eq => (
                <button
                  key={eq.id}
                  onClick={() => toggleItem(selectedEquipment, setSelectedEquipment, eq.id)}
                  className={`p-6 rounded-2xl border text-left transition-all hover:shadow-xl hover:scale-[1.02] ${selectedEquipment.includes(eq.id)
                    ? 'bg-purple-50 border-purple-400 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/30'
                    }`}
                >
                  <div className="flex items-center gap-5">
                    <span className="text-5xl flex-shrink-0">{eq.icon}</span>
                    <div>
                      <div className="text-xl font-bold text-gray-900">{eq.name}</div>
                      <div className="text-sm text-gray-600 mt-2">
                        Noise: <strong>{eq.noise} dB</strong> | Air: <strong>{eq.airPollution}</strong> | Dust: <strong>{eq.dust}</strong>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="p-6 border-t bg-gray-50 sticky bottom-0">
              <button
                onClick={() => setShowEquipmentModal(false)}
                className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-purple-700 transition shadow-lg"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analyze;
