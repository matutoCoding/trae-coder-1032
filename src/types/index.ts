export interface Grotto {
  id: string;
  name: string;
  location: string;
  era: string;
  level: 'national' | 'provincial' | 'municipal';
  description: string;
  area: number;
  imageUrl: string;
  relicCount: number;
  diseaseCount: number;
  coordinate: {
    lat: number;
    lng: number;
  };
  status: 'normal' | 'warning' | 'repairing';
}

export interface CulturalRelic {
  id: string;
  grottoId: string;
  name: string;
  type: 'statue' | 'mural' | 'inscription' | 'other';
  era: string;
  level: 'first' | 'second' | 'third' | 'ordinary';
  description: string;
  imageUrl: string;
  condition: 'good' | 'fair' | 'poor';
}

export type DiseaseType = 'weathering' | 'crack' | 'water' | 'biological' | 'structural';
export type DiseaseLevel = 'mild' | 'moderate' | 'severe';
export type DiseaseStatus = 'monitoring' | 'restoring' | 'resolved';

export interface DiseaseRecord {
  id: string;
  grottoId: string;
  grottoName: string;
  type: DiseaseType;
  level: DiseaseLevel;
  location: string;
  discoverDate: string;
  status: DiseaseStatus;
  description: string;
  imageUrl: string;
  monitorPoints: string[];
}

export interface MonitorPoint {
  id: string;
  grottoId: string;
  grottoName: string;
  name: string;
  type: 'crack' | 'displacement' | 'stress' | 'tilt';
  status: 'normal' | 'warning' | 'alarm';
  latestValue: number;
  unit: string;
  threshold: {
    warning: number;
    alarm: number;
  };
  lastUpdate: string;
  historyData: {
    time: string;
    value: number;
  }[];
}

export interface EnvironmentData {
  id: string;
  grottoId: string;
  temperature: number;
  humidity: number;
  light: number;
  co2: number;
  timestamp: string;
}

export type RestorationStatus = 'planning' | 'ongoing' | 'completed' | 'suspended';

export interface RestorationProject {
  id: string;
  grottoId: string;
  grottoName: string;
  diseaseId: string;
  name: string;
  startDate: string;
  endDate: string;
  status: RestorationStatus;
  progress: number;
  manager: string;
  budget: number;
  description: string;
  materials: string[];
  records: RestorationRecord[];
}

export interface RestorationRecord {
  id: string;
  date: string;
  content: string;
  operator: string;
  imageUrl: string;
}

export interface RestorationPhase {
  id: string;
  projectId: string;
  name: string;
  startDate: string;
  endDate?: string;
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
  responsiblePerson: string;
  description: string;
  materials: { name: string; amount: string; unit: string }[];
  imageUrl: string;
  acceptanceConclusion?: string;
  acceptanceDate?: string;
  acceptancePerson?: string;
}

export type ReservationStatus = 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed';

export interface VisitorReservation {
  id: string;
  visitorName: string;
  phone: string;
  idCard: string;
  visitDate: string;
  timeSlot: string;
  visitorCount: number;
  status: ReservationStatus;
  createTime: string;
  grottoIds: string[];
  assignedTimeSlot?: string;
  recommendedRoute?: string;
  reviewNote?: string;
}

export interface VisitorStatistics {
  date: string;
  totalVisitors: number;
  peakVisitors: number;
  reservationCount: number;
  walkInCount: number;
}

export interface DigitalAsset {
  id: string;
  grottoId: string;
  grottoName: string;
  type: 'photo' | '3d-model' | 'point-cloud' | 'video' | 'scan';
  name: string;
  url: string;
  thumbnail: string;
  description: string;
  createDate: string;
  fileSize: number;
  resolution?: string;
}

export interface CollectionTask {
  id: string;
  name: string;
  grottoId: string;
  type: 'photography' | 'laser-scan' | '3d-scan';
  status: 'pending' | 'in-progress' | 'completed';
  progress: number;
  device: string;
  operator: string;
  startDate: string;
  endDate?: string;
}

export type ResearchStatus = 'ongoing' | 'completed' | 'suspended';

export interface ResearchProject {
  id: string;
  name: string;
  researcher: string;
  institution: string;
  startDate: string;
  endDate: string;
  status: ResearchStatus;
  description: string;
  budget: number;
  keywords: string[];
  grottoIds: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  publishDate: string;
  abstract: string;
  keywords: string[];
  projectId?: string;
}

export type WarningLevel = 'info' | 'warning' | 'danger';
export type WarningType = 'disease' | 'environment' | 'structure' | 'visitor';
export type WarningStatus = 'pending' | 'processing' | 'resolved';

export interface WarningRecord {
  id: string;
  type: WarningType;
  level: WarningLevel;
  title: string;
  message: string;
  grottoId?: string;
  grottoName?: string;
  monitorPointId?: string;
  status: WarningStatus;
  createTime: string;
  handleTime?: string;
  handler?: string;
  handleNote?: string;
}

export interface StatCardData {
  title: string;
  value: number;
  unit?: string;
  trend?: number;
  trendType?: 'up' | 'down';
  icon: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'expert' | 'restorer' | 'researcher' | 'staff';
  avatar: string;
  email: string;
}

export interface RouteItem {
  path: string;
  name: string;
  icon: string;
  children?: RouteItem[];
}
