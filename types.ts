
export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  trustScore: number;
  badges: string[];
  travelHistory: TravelHistoryEntry[];
  skills: string[];
}

export interface LocationIntel {
  sectorName: string;
  city: string;
  country: string;
  vibe: string;
  safetyLevel: 'high' | 'medium' | 'monitored';
}

export interface TravelHistoryEntry {
  destination: string;
  date: string;
  role: string;
  feedback: string;
  coords: { lat: number; lng: number };
  distanceKm: number;
  strangersCount: number;
  travelHours: number;
}

export type TravelMode = 'bike' | 'car' | 'train' | 'flight' | 'any';

export interface JourneyIntent {
  id: string;
  userId: string;
  destination: string;
  rendezvousPoint: string;
  rendezvousCoords: { lat: number; lng: number };
  destinationCoords: { lat: number; lng: number };
  date: string;
  vibe: 'adventurous' | 'relaxed' | 'efficient' | 'budget';
  travelMode: TravelMode;
  description: string;
  isFuzzy?: boolean; // New: Protection for privacy
}

export interface Pod {
  id: string;
  ownerId: string;
  name: string;
  destination: string;
  rendezvousPoint: string;
  rendezvousCoords: { lat: number; lng: number };
  destinationCoords: { lat: number; lng: number };
  members: UserProfile[];
  expiresAt: string;
  messages: ChatMessage[];
  travelMode?: TravelMode;
}

export interface ActiveMission {
  peer: UserProfile;
  landmark: string;
  tacticalReason: string;
  estimatedSyncTime: string;
  rendezvousCoords: { lat: number; lng: number };
  status: 'en-route' | 'arrived' | 'delayed'; // New: Live tracking status
}

export interface JoinRequest {
  id: string;
  podId: string;
  podName: string;
  requester: UserProfile;
  status: 'pending' | 'accepted' | 'declined';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  type?: 'text' | 'tactical-update' | 'landmark-card'; // New: Structured comms
}

export enum AppTab {
  HOME = 'home',
  SEARCH = 'search',
  DISCOVER = 'discover',
  CHAT = 'chat',
  PROFILE = 'profile'
}

declare global {
  interface Window {
    L: any;
  }
}
