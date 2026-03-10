
import React from 'react';
import { BinData } from '../types';

interface SensorDashboardProps {
  data: BinData;
}

const SensorDashboard: React.FC<SensorDashboardProps> = ({ data }) => {
  const { temp, gasConcentration, pressure } = data.lastSensorReading;

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="glass rounded-2xl p-3 text-center border-custom-orange/10">
        <div className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1">Temp</div>
        <div className="text-lg font-bold text-custom-orange">{temp}°C</div>
      </div>
      <div className="glass rounded-2xl p-3 text-center border-custom-orange/10">
        <div className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1">Gas</div>
        <div className="text-lg font-bold text-custom-orange">{gasConcentration}ppm</div>
      </div>
      <div className="glass rounded-2xl p-3 text-center border-custom-orange/10">
        <div className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1">Pressure</div>
        <div className="text-lg font-bold text-custom-orange">{pressure}hPa</div>
      </div>
    </div>
  );
};

export default SensorDashboard;
