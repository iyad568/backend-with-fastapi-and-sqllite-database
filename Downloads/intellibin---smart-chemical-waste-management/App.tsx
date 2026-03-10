
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BinStatus, BinData, Chemical, AnalysisResult, LogEntry, LogType, RecyclableBinData, RecyclableItem } from './types';
import { analyzeAndSortChemical } from './services/geminiService';
import QRScanner from './components/QRScanner';
import SensorDashboard from './components/SensorDashboard';
import LogView from './components/LogView';
import RecyclableDashboard from './components/RecyclableDashboard';

const MOCK_BIN_DATA: BinData = {
  id: "BIN-7729-ALPHA",
  name: "IntelliBin Lab A-1",
  status: BinStatus.SAFE,
  contents: [
    { id: '1', name: 'Sodium Hydroxide', category: 'Base', compartment: 'B', addedAt: '2023-10-24T10:00:00Z' },
    { id: '2', name: 'Ammonia', category: 'Base', compartment: 'B', addedAt: '2023-10-24T14:30:00Z' }
  ],
  lastSensorReading: {
    temp: 24.2,
    gasConcentration: 12,
    pressure: 1013
  }
};

const MOCK_RECYCLABLE_DATA: RecyclableBinData = {
  id: "RECYCLE-001",
  name: "Recycling Station",
  contents: [],
  compartments: {
    glass: { weight: 0, items: [] },
    metal: { weight: 0, items: [] },
    plastic: { weight: 0, items: [] }
  }
};

const AppContent: React.FC<{
  isConnected: boolean;
  setIsConnected: (v: boolean) => void;
  showScanner: boolean;
  setShowScanner: (v: boolean) => void;
  binData: BinData | null;
  setBinData: React.Dispatch<React.SetStateAction<BinData | null>>;
  inputChemical: string;
  setInputChemical: (v: string) => void;
  analysis: AnalysisResult | null;
  setAnalysis: (v: AnalysisResult | null) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (v: boolean) => void;
  notifications: string[];
  setNotifications: React.Dispatch<React.SetStateAction<string[]>>;
  logs: LogEntry[];
  addLog: (type: LogType, title: string, description: string, status: BinStatus, comp?: string) => void;
  recyclableData: RecyclableBinData;
  setRecyclableData: React.Dispatch<React.SetStateAction<RecyclableBinData>>;
  onScanRecyclable: (type: 'glass' | 'metal' | 'plastic', weight: number) => void;
}> = (props) => {
  const { 
    isConnected, setIsConnected, showScanner, setShowScanner, 
    binData, setBinData, inputChemical, setInputChemical, 
    analysis, setAnalysis, isAnalyzing, setIsAnalyzing, 
    notifications, setNotifications, logs, addLog,
    recyclableData, setRecyclableData, onScanRecyclable
  } = props;

  const location = useLocation();

  const handleConnect = (id: string) => {
    setBinData(MOCK_BIN_DATA);
    setIsConnected(true);
    setShowScanner(false);
    addLog(LogType.SYSTEM, "System Ready", "Connected to IntelliBin Lab A-1. All compartments online.", BinStatus.SAFE);
  };

  const handleSortAndCheck = async () => {
    if (!inputChemical || !binData) return;
    setIsAnalyzing(true);
    const result = await analyzeAndSortChemical(inputChemical, binData.contents);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  const addToBin = () => {
    if (!inputChemical || !binData || !analysis || (analysis && analysis.safety === 'HAZARDOUS')) return;

    const newChem: Chemical = {
      id: Date.now().toString(),
      name: inputChemical,
      category: analysis.category,
      compartment: analysis.compartment,
      addedAt: new Date().toISOString()
    };

    setBinData(prev => prev ? ({
      ...prev,
      contents: [newChem, ...prev.contents]
    }) : null);

    addLog(LogType.DISPOSAL, `Disposed: ${newChem.name}`, `Assigned to Compartment ${newChem.compartment} (${newChem.category}).`, binData.status, newChem.compartment);
    setInputChemical('');
    setAnalysis(null);
    setNotifications(prev => [`Placed ${newChem.name} in Comp ${newChem.compartment}.`, ...prev]);
  };

  const getStatusColor = (status: string | undefined) => {
    switch (status) {
      case 'SAFE': return 'text-green-400';
      case 'WARNING': return 'text-yellow-400';
      case 'HAZARDOUS': return 'text-red-500';
      case 'DANGER': return 'text-red-500';
      default: return 'text-zinc-500';
    }
  };

  const getStatusBg = (status: string | undefined) => {
    switch (status) {
      case 'SAFE': return 'bg-green-500/20 border-green-500/30';
      case 'WARNING': return 'bg-yellow-500/20 border-yellow-500/30';
      case 'HAZARDOUS': return 'bg-red-500/20 border-red-500/30';
      default: return 'bg-zinc-500/20 border-zinc-500/30';
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="w-20 h-20 mb-4 text-custom-orange glow-text flex items-center justify-center">
             <svg viewBox="0 0 24 24" fill="none" className="w-full h-full" stroke="currentColor" strokeWidth="1.5">
              <path d="M7.5 3L6.5 4.5V21H17.5V4.5L16.5 3H7.5Z" strokeLinejoin="round"/>
              <path d="M7 8H17" strokeLinecap="round"/>
              <path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" fill="currentColor" fillOpacity="0.2"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold glow-text text-custom-orange mb-2">IntelliBin</h1>
          <p className="text-zinc-600 text-sm font-light">Intelligent sorting for hazardous waste</p>
        </div>

        <button 
          onClick={() => setShowScanner(true)}
          className="w-full max-w-xs aspect-square flex flex-col items-center justify-center glass rounded-3xl border-custom-orange/20 glow-orange transition-all hover:border-custom-orange/50 group active:scale-95"
        >
          <div className="mb-6 p-4 rounded-2xl bg-custom-orange/10 group-hover:bg-custom-orange/20 transition-colors">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-custom-orange">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
              <path d="M14 14H17V17H14V14Z" fill="currentColor"/><path d="M19 19H21V21H19V19Z" fill="currentColor"/>
            </svg>
          </div>
          <span className="text-custom-orange font-medium text-lg">Scan QR to Start</span>
        </button>
        {showScanner && <QRScanner onScan={handleConnect} onClose={() => setShowScanner(false)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex flex-col max-w-md mx-auto shadow-2xl relative">
      <header className="p-6 pt-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="p-2 glass rounded-lg border-custom-orange/20">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-custom-orange" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7.5 3L6.5 4.5V21H17.5V4.5L16.5 3H7.5Z" strokeLinejoin="round"/>
               </svg>
            </div>
            <h2 className="text-xl font-bold text-custom-orange glow-text">IntelliBin</h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border-custom-orange/20">
          <div className="w-2 h-2 rounded-full bg-green-500 pulse-orange"></div>
          <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-tighter">System Active</span>
        </div>
      </header>

      <main className="flex-1 p-6 overflow-y-auto pb-32">
        <Routes>
          <Route path="/" element={
            <>
              <SensorDashboard data={binData!} />
              
              <section className="glass rounded-3xl p-6 mb-6 border-custom-orange/10 shadow-inner">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-10 h-10 rounded-xl bg-custom-orange/10 flex items-center justify-center text-custom-orange">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L15 8L21 9L17 14L18 20L12 17L6 20L7 14L3 9L9 8L12 2Z"/></svg>
                   </div>
                   <div>
                     <h3 className="text-sm font-semibold text-custom-orange">Sorting Assistant</h3>
                     <p className="text-[10px] text-zinc-500">Enter chemical to find correct compartment</p>
                   </div>
                </div>

                <div className="relative mb-4">
                  <input 
                    type="text" 
                    value={inputChemical}
                    onChange={(e) => setInputChemical(e.target.value)}
                    placeholder="Search chemical name..."
                    className="w-full bg-black/40 border border-custom-orange/20 rounded-2xl py-4 px-5 text-white placeholder-zinc-700 focus:outline-none focus:border-custom-orange/50 transition-all font-medium"
                  />
                </div>

                <button 
                  onClick={handleSortAndCheck}
                  disabled={!inputChemical || isAnalyzing}
                  className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                    isAnalyzing ? 'bg-custom-orange-800/50 text-zinc-400 cursor-not-allowed' : 'bg-custom-orange-600 hover:bg-custom-orange-500 text-white shadow-lg shadow-custom-orange/30'
                  }`}
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-zinc-400 border-t-transparent rounded-full animate-spin"></div>
                      Sorting...
                    </>
                  ) : 'Identify Compartment'}
                </button>

                {analysis && (
                  <div className={`mt-6 p-5 rounded-3xl border-2 ${getStatusBg(analysis.safety)} animate-in zoom-in-95 duration-300`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                           <span className={`text-[10px] font-bold uppercase tracking-widest ${getStatusColor(analysis.safety)}`}>
                             {analysis.safety} • {analysis.category}
                           </span>
                        </div>
                        <h4 className="text-2xl font-bold text-white tracking-tight">Compartment {analysis.compartment}</h4>
                      </div>
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl font-black text-custom-orange border border-white/10">
                        {analysis.compartment}
                      </div>
                    </div>
                    
                    <p className="text-xs text-zinc-300 leading-relaxed mb-4 pb-4 border-b border-white/5">
                      {analysis.reason}
                    </p>

                    {analysis.safety === 'HAZARDOUS' ? (
                      <div className="flex items-center gap-3 p-3 bg-red-500/20 rounded-xl border border-red-500/30">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        <p className="text-[10px] text-red-400 font-bold uppercase tracking-tight">DANGER: Do not add to this bin.</p>
                      </div>
                    ) : (
                      <button 
                        onClick={addToBin}
                        className="w-full py-3 bg-white text-black rounded-xl text-xs font-black uppercase tracking-widest hover:bg-orange-100 transition-colors"
                      >
                        Confirm Disposal In Comp {analysis.compartment}
                      </button>
                    )}
                  </div>
                )}
              </section>

              <section>
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Storage Summary</h3>
                  <div className="flex gap-2">
                     {['A','B','C','D','E'].map(c => (
                        <div key={c} className="w-5 h-5 rounded bg-zinc-900 border border-white/5 flex items-center justify-center text-[8px] text-zinc-600 font-bold">{c}</div>
                     ))}
                  </div>
                </div>
                <div className="space-y-3">
                  {binData?.contents.slice(0, 3).map(chem => (
                    <div key={chem.id} className="glass p-4 rounded-2xl border-custom-orange/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-custom-orange/10 flex items-center justify-center text-xs font-bold text-custom-orange border border-custom-orange/10">
                           {chem.compartment}
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-zinc-200">{chem.name}</h4>
                          <p className="text-[9px] text-zinc-500">{chem.category} • {new Date(chem.addedAt).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {binData && binData.contents.length > 3 && (
                    <Link to="/log" className="block text-center text-[10px] font-bold text-custom-orange uppercase py-2 hover:tracking-widest transition-all">View All Entries</Link>
                  )}
                </div>
              </section>
            </>
          } />
          <Route path="/recycle" element={<RecyclableDashboard recyclableData={recyclableData} logs={logs} onScanItem={onScanRecyclable} />} />
          <Route path="/log" element={<LogView logs={logs} />} />
        </Routes>
      </main>

      {notifications.length > 0 && (
        <div className="absolute bottom-24 left-6 right-6 z-40 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-custom-orange-600 p-4 rounded-2xl shadow-2xl flex items-center justify-between border border-custom-orange-400">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center animate-pulse">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </div>
              <p className="text-[10px] font-bold text-white pr-4">{notifications[0]}</p>
            </div>
            <button onClick={() => setNotifications(prev => prev.slice(1))} className="text-white/60 hover:text-white">✕</button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-md p-4 px-8 glass border-t border-custom-orange/10 flex items-center justify-between rounded-t-3xl z-50">
        <Link to="/" className={`p-2 flex flex-col items-center gap-1 transition-colors ${location.pathname === '/' ? 'text-custom-orange' : 'text-zinc-600 hover:text-custom-orange'}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="text-[8px] font-black uppercase tracking-tighter">Scan</span>
        </Link>
        <Link to="/recycle" className={`p-2 flex flex-col items-center gap-1 transition-colors ${location.pathname === '/recycle' ? 'text-custom-orange' : 'text-zinc-600 hover:text-custom-orange'}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          <span className="text-[8px] font-black uppercase tracking-tighter">Recycle</span>
        </Link>
        <Link to="/log" className={`p-2 flex flex-col items-center gap-1 transition-colors ${location.pathname === '/log' ? 'text-custom-orange' : 'text-zinc-600 hover:text-custom-orange'}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7"/><path d="M16 19h6"/><path d="M19 16v6"/></svg>
          <span className="text-[8px] font-black uppercase tracking-tighter">Logs</span>
        </Link>
      </nav>
    </div>
  );
};

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [binData, setBinData] = useState<BinData | null>(null);
  const [inputChemical, setInputChemical] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [recyclableData, setRecyclableData] = useState<RecyclableBinData>(MOCK_RECYCLABLE_DATA);

  const addLog = (type: LogType, title: string, description: string, status: BinStatus, comp?: string) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      title,
      description,
      timestamp: new Date().toISOString(),
      binStatus: status,
      compartment: comp
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const onScanRecyclable = (type: 'glass' | 'metal' | 'plastic', weight: number) => {
    const newItem: RecyclableItem = {
      id: Date.now().toString(),
      type,
      weight,
      addedAt: new Date().toISOString(),
      compartment: type
    };

    setRecyclableData(prev => ({
      ...prev,
      contents: [newItem, ...prev.contents],
      compartments: {
        ...prev.compartments,
        [type]: {
          weight: prev.compartments[type].weight + weight,
          items: [newItem, ...prev.compartments[type].items]
        }
      }
    }));

    addLog(LogType.RECYCLABLE, `Recycled ${type}`, `Added ${weight.toFixed(2)}kg of ${type} to recycling bin.`, BinStatus.SAFE, type);
    setNotifications(prev => [`Recycled ${weight.toFixed(2)}kg of ${type}!`, ...prev]);
  };

  useEffect(() => {
    if (isConnected) {
      const timer = setTimeout(() => {
        const msg = "Alert: Slight temperature increase detected in Bin A-1";
        setNotifications(prev => [msg, ...prev]);
        addLog(LogType.ALERT, "Thermal Variance", msg, BinStatus.WARNING);
        setBinData(prev => prev ? ({ ...prev, status: BinStatus.WARNING }) : null);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [isConnected]);

  return (
    <HashRouter>
      <AppContent 
        isConnected={isConnected} setIsConnected={setIsConnected}
        showScanner={showScanner} setShowScanner={setShowScanner}
        binData={binData} setBinData={setBinData}
        inputChemical={inputChemical} setInputChemical={setInputChemical}
        analysis={analysis} setAnalysis={setAnalysis}
        isAnalyzing={isAnalyzing} setIsAnalyzing={setIsAnalyzing}
        notifications={notifications} setNotifications={setNotifications}
        logs={logs} addLog={addLog}
        recyclableData={recyclableData} setRecyclableData={setRecyclableData}
        onScanRecyclable={onScanRecyclable}
      />
    </HashRouter>
  );
};

export default App;
