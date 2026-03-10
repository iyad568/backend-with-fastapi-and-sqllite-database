
import React from 'react';
import { LogEntry, LogType, BinStatus } from '../types';

interface LogViewProps {
  logs: LogEntry[];
}

const LogView: React.FC<LogViewProps> = ({ logs }) => {
  const getStatusColor = (status: BinStatus) => {
    switch (status) {
      case BinStatus.SAFE: return 'bg-green-500';
      case BinStatus.WARNING: return 'bg-yellow-500';
      case BinStatus.DANGER: return 'bg-red-500';
      default: return 'bg-zinc-500';
    }
  };

  const getTypeIcon = (type: LogType, comp?: string) => {
    if (type === LogType.DISPOSAL) {
      return (
        <div className="w-10 h-10 rounded-xl bg-custom-orange/20 flex flex-col items-center justify-center text-custom-orange border border-custom-orange/20">
          <span className="text-[8px] font-black uppercase leading-none mb-1">Comp</span>
          <span className="text-sm font-black leading-none">{comp || '?'}</span>
        </div>
      );
    }
    if (type === LogType.RECYCLABLE) {
      return (
        <div className="w-10 h-10 rounded-xl bg-custom-orange/20 flex items-center justify-center text-custom-orange border border-custom-orange/20">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
          </svg>
        </div>
      );
    }
    
    switch (type) {
      case LogType.ALERT:
        return (
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-500 border border-red-500/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-xl bg-zinc-500/20 flex items-center justify-center text-zinc-400 border border-zinc-500/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white tracking-tight mb-1">System Logs</h3>
        <p className="text-xs text-zinc-500 font-medium">Full history of sorting and alerts</p>
      </div>

      <div className="space-y-4 pb-12">
        {logs.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center flex flex-col items-center border-dashed">
             <div className="text-zinc-600 mb-2 font-bold text-xs uppercase tracking-widest">No activity found</div>
             <p className="text-[10px] text-zinc-700">Records will appear here after disposal.</p>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="glass rounded-2xl p-4 border-white/5 hover:border-custom-orange/20 transition-all duration-300">
              <div className="flex gap-4">
                {getTypeIcon(log.type, log.compartment)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm font-bold ${log.type === LogType.ALERT ? 'text-red-400' : 'text-zinc-200'}`}>
                      {log.title}
                    </h4>
                    <span className="text-[9px] text-zinc-600 font-bold uppercase">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mb-3 leading-relaxed">{log.description}</p>
                  
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(log.binStatus)} animate-pulse`}></div>
                    <span className="text-[8px] uppercase tracking-widest font-black text-zinc-600">
                      System State: {log.binStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LogView;
