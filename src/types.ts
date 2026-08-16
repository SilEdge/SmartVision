export interface LicensePlateSample {
  id: string;
  plateNumber: string;
  region: string;
  type: 'standard' | 'electric' | 'taxi' | 'transit' | 'diplomatic';
  vehicleModel: string;
  color: string;
  confidence: number;
  fuelType: 'АИ-95' | 'АИ-92' | 'АИ-98' | 'ДТ' | 'ДТ-Евро' | 'LPG (Газ)' | 'Malanka 120kW';
  isDrivePayUser: boolean;
  drivePayBalance: number;
}

export interface CameraStream {
  id: string;
  name: string;
  location: string;
  fps: number;
  resolution: string;
  status: 'active' | 'warning' | 'standby';
  currentVehicle?: LicensePlateSample;
  aiDetections: Array<{
    id: string;
    label: string;
    confidence: number;
    box: { x: number; y: number; width: number; height: number };
    type: 'plate' | 'vehicle' | 'person' | 'nozzle' | 'hazard' | 'ev_plug';
    alert?: boolean;
    alertMessage?: string;
  }>;
}

export interface SoftwarePackage {
  id: string;
  name: string;
  codeName: string;
  version: string;
  releaseDate: string;
  category: 'server' | 'client' | 'hardware' | 'sdk';
  fileSize: string;
  os: string;
  architecture: string;
  sha256: string;
  downloadUrl: string;
  description: string;
  features: string[];
  systemRequirements: {
    cpu: string;
    ram: string;
    gpu: string;
    storage: string;
    os: string;
  };
  recommendedFor: string;
  isLTS?: boolean;
}

export interface SafetyIncident {
  id: string;
  title: string;
  category: 'smoking' | 'nozzle_driveaway' | 'blockage' | 'phone_usage' | 'spill';
  severity: 'critical' | 'high' | 'medium';
  description: string;
  reactionTime: string;
  automatedAction: string;
  preventedDamage: string;
}

export interface RoiParameters {
  stationsCount: number;
  dailyCarsPerStation: number;
  averageCheckByn: number;
  drivePayAdoptionRate: number;
  cashierTimeSavedSeconds: number;
  hardwareBreakagesPreventedPerYear: number;
}
