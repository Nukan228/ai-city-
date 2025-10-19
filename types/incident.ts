export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Photo {
  uri: string;
  base64?: string;
  width?: number;
  height?: number;
}

export interface Incident {
  id?: string;
  description: string;
  photos: Photo[];
  location: Location;
  issueType: string;
  severity: number;
  createdAt: Date;
  status?: 'draft' | 'submitted' | 'processing' | 'resolved';
}

export interface IncidentResponse {
  issue_type: string;
  severity: number;
  urgency: 'immediate' | '24h' | '72h' | 'routine';
  suggested_department: string;
}