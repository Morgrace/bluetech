export interface DroneData {
  sn: string | number;
  name: string;
  latitude: number;
  longitude: number;
  battery: number;
  direction: string;
  status: 'online' | 'offline';
  feedType: 'DRONE' | 'BODY CAM' | 'CCTV';
  hasAgoraStream: boolean;
  appId?: string;
  token?: string;
  channel?: string;
  agoraChannel?: string | null;
}

export interface IncidentData {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'RESOLVED' | 'IN PROGRESS' | 'MONITORING';
  timestamp: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface MetricData {
  label: string;
  value: string | number;
  change?: {
    value: string;
    type: 'increase' | 'decrease';
  };
  icon: string;
  color: string;
}