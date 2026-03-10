import React, { useState } from 'react';
import { RecyclableBinData, RecyclableItem, LogEntry, LogType, BinStatus } from '../types';

interface RecyclableDashboardProps {
  recyclableData: RecyclableBinData;
  logs: LogEntry[];
  onScanItem: (type: 'glass' | 'metal' | 'plastic', weight: number) => void;
}

const RecyclableDashboard: React.FC<RecyclableDashboardProps> = ({
  recyclableData,
  logs,
  onScanItem
}) => {
  const [showScanner, setShowScanner] = useState(false);
  const [scannedType, setScannedType] = useState<'glass' | 'metal' | 'plastic' | null>(null);

  const handleScanClick = (type: 'glass' | 'metal' | 'plastic') => {
    setScannedType(type);
    setShowScanner(true);
    // Simulate scanning and adding item
    setTimeout(() => {
      const weight = Math.random() * 2 + 0.1; // Random weight between 0.1-2.1 kg
      onScanItem(type, weight);
      setShowScanner(false);
      setScannedType(null);
    }, 2000);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'glass': return 'text-custom-orange border-custom-orange/20 bg-custom-orange/10';
      case 'metal': return 'text-custom-orange border-custom-orange/20 bg-custom-orange/10';
      case 'plastic': return 'text-custom-orange border-custom-orange/20 bg-custom-orange/10';
      default: return 'text-zinc-400 border-zinc-500/20 bg-zinc-500/10';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'glass':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 2v2a4 4 0 0 0 8 0V2"/>
            <path d="M6 6h12l-1 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 6z"/>
            <line x1="6" y1="6" x2="18" y2="6"/>
          </svg>
        );
      case 'metal':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2l-1 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4l-1-2z"/>
            <line x1="3" y1="4" x2="21" y2="4"/>
            <line x1="3" y1="20" x2="21" y2="20"/>
            <path d="M9 8h6"/>
            <path d="M9 12h6"/>
          </svg>
        );
      case 'plastic':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.83z"/>
            <line x1="7" y1="7" x2="7.01" y2="7"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const recyclableLogs = logs.filter(log => log.type === LogType.RECYCLABLE);

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-custom-orange tracking-tight mb-1">Recyclable Materials</h3>
        <p className="text-xs text-zinc-500 font-medium">Scan and sort recyclable items</p>
      </div>

      {/* Compartment Status */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {Object.entries(recyclableData.compartments).map(([type, data]) => (
          <div key={type} className="glass rounded-2xl p-4 border-white/10 hover:border-custom-orange/20 transition-all">
            <div className={`w-12 h-12 rounded-xl ${getTypeColor(type)} flex items-center justify-center mb-3 mx-auto`}>
              {getTypeIcon(type)}
            </div>
            <div className="text-center">
              <h4 className="text-sm font-bold text-white capitalize mb-1">{type}</h4>
              <p className="text-lg font-black text-custom-orange">{data.weight.toFixed(1)}kg</p>
              <p className="text-[10px] text-zinc-500">{data.items.length} items</p>
            </div>
          </div>
        ))}
      </div>

      {/* Scan Buttons */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-white mb-4">Scan New Item</h4>
        <div className="grid grid-cols-3 gap-3">
          {(['glass', 'metal', 'plastic'] as const).map((type) => (
            <button
              key={type}
              onClick={() => handleScanClick(type)}
              disabled={showScanner}
              className={`aspect-square glass rounded-2xl border-2 ${getTypeColor(type)} flex flex-col items-center justify-center transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {showScanner && scannedType === type ? (
                <div className="w-8 h-8 border-4 border-custom-orange border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <div className="mb-2">{getTypeIcon(type)}</div>
                  <span className="text-xs font-bold capitalize">{type}</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Recent Activity</h4>
        <div className="space-y-3 pb-12">
          {recyclableLogs.length === 0 ? (
            <div className="glass rounded-3xl p-8 text-center border-dashed">
              <div className="text-zinc-600 mb-2 font-bold text-xs uppercase tracking-widest">No activity</div>
              <p className="text-[10px] text-zinc-700">Scanned items will appear here.</p>
            </div>
          ) : (
            recyclableLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="glass rounded-2xl p-4 border-white/5 hover:border-custom-orange/20 transition-all">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-custom-orange/20 flex items-center justify-center text-custom-orange border border-custom-orange/20">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.83z"/>
                      <line x1="7" y1="7" x2="7.01" y2="7"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-zinc-200">{log.title}</h4>
                      <span className="text-[9px] text-zinc-600 font-bold uppercase">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mb-2">{log.description}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-custom-orange animate-pulse"></div>
                      <span className="text-[8px] uppercase tracking-widest font-black text-zinc-600">
                        {log.compartment}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RecyclableDashboard;