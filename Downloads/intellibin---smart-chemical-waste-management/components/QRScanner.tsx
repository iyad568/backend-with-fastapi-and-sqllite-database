
import React, { useState, useEffect } from 'react';

interface QRScannerProps {
  onScan: (id: string) => void;
  onClose: () => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScan, onClose }) => {
  const [scanning, setScanning] = useState(true);

  // Simulated scanning effect
  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, you'd use navigator.mediaDevices and a library like html5-qrcode
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleMockScan = () => {
    onScan("BIN-7729-ALPHA");
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/90 p-4">
      <div className="w-full max-w-sm aspect-square relative glass rounded-3xl overflow-hidden mb-8 border-2 border-custom-orange/50 glow-orange">
        {/* Mock camera view */}
        <div className="absolute inset-0 bg-transparent flex items-center justify-center" style={{
          background: `
            url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix in='SourceGraphic' type='matrix' values='0 0 0 0 0.2  0 0 0 0 0.4  0 0 0 0 0.8  0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E"),
            radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3), transparent 70%),
            linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(186,230,253,0.2) 50%, rgba(125,211,252,0.1) 100%)
          `,
          backgroundSize: '128px 128px, 100% 100%, cover',
          backgroundRepeat: 'repeat, no-repeat, no-repeat'
        }}>
            <div className="w-64 h-64 border-2 border-white rounded-xl relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-custom-orange -mt-1 -ml-1"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-custom-orange -mt-1 -mr-1"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-custom-orange -mb-1 -ml-1"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-custom-orange -mb-1 -mr-1"></div>
                
                {/* Scanning line animation */}
                <div className="absolute top-0 left-0 w-full h-1 bg-custom-orange/80 shadow-[0_0_15px_rgba(var(--custom-orange-rgb),1)] animate-[scan_2s_infinite_linear]"></div>
            </div>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-custom-orange font-medium glow-text">Align QR code within frame</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <button 
          onClick={handleMockScan}
          className="bg-custom-orange-600 hover:bg-custom-orange-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg glow-orange active:scale-95"
        >
          Simulate Scan
        </button>
        <button 
          onClick={onClose}
          className="text-zinc-400 font-medium py-2"
        >
          Cancel
        </button>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          50% { top: 100%; }
          100% { top: 0; }
        }
      `}</style>
    </div>
  );
};

export default QRScanner;
