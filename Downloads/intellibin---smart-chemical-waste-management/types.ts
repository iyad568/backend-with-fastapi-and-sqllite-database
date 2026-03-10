
export enum BinStatus {
  SAFE = 'SAFE',
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  DISCONNECTED = 'DISCONNECTED'
}

export enum LogType {
  DISPOSAL = 'DISPOSAL',
  ALERT = 'ALERT',
  SYSTEM = 'SYSTEM',
  RECYCLABLE = 'RECYCLABLE'
}

export interface Chemical {
  id: string;
  name: string;
  category: string;
  compartment: string;
  addedAt: string;
}

export interface RecyclableItem {
  id: string;
  type: 'glass' | 'metal' | 'plastic';
  weight: number; // in kg
  addedAt: string;
  compartment: string;
}

export interface LogEntry {
  id: string;
  type: LogType;
  title: string;
  description: string;
  timestamp: string;
  binStatus: BinStatus;
  compartment?: string;
}

export interface BinData {
  id: string;
  name: string;
  contents: Chemical[];
  status: BinStatus;
  lastSensorReading: {
    temp: number;
    gasConcentration: number;
    pressure: number;
  };
}

export interface RecyclableBinData {
  id: string;
  name: string;
  contents: RecyclableItem[];
  compartments: {
    glass: { weight: number; items: RecyclableItem[] };
    metal: { weight: number; items: RecyclableItem[] };
    plastic: { weight: number; items: RecyclableItem[] };
  };
}

export interface AnalysisResult {
  safety: 'SAFE' | 'WARNING' | 'HAZARDOUS';
  reason: string;
  category: string;
  compartment: string;
  precaution?: string;
}
