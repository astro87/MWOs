
import React from 'react';
import { UserProfile, JourneyIntent, Pod } from './types';

export interface BadgeDefinition {
  id: string;
  name: string;
  icon: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: 'exploration' | 'social' | 'logistics' | 'culture' | 'resilience' | 'group';
  xpValue: number;
}

export const BADGE_DATABASE: BadgeDefinition[] = [
  // EXTREME HARD (LEGENDARY - 1000 XP)
  { id: 'leg_1', name: 'The Untouchable', icon: 'shield_with_heart', description: 'Reach a Trust Score of 1,000.', rarity: 'legendary', category: 'social', xpValue: 1000 },
  { id: 'leg_2', name: 'Continental Ghost', icon: 'public', description: 'Active pulses on 6 different continents.', rarity: 'legendary', category: 'exploration', xpValue: 1000 },
  { id: 'leg_3', name: 'Pod Overlord', icon: 'leaderboard', description: 'Lead 50 successful Pod missions to completion.', rarity: 'legendary', category: 'group', xpValue: 1000 },
  { id: 'leg_4', name: 'Zero Emission God', icon: 'eco', description: 'Track 500km of non-motorized travel.', rarity: 'legendary', category: 'logistics', xpValue: 1000 },
  { id: 'leg_5', name: 'Eternal Voyager', icon: 'all_inclusive', description: 'Accumulate 2,000 hours of active journey tracking.', rarity: 'legendary', category: 'exploration', xpValue: 1000 },
  { id: 'leg_6', name: 'Precision Pulse', icon: 'timer_10_alt_1', description: 'Arrive at 100 rendezvous within 30 seconds of schedule.', rarity: 'legendary', category: 'logistics', xpValue: 1000 },
  { id: 'leg_7', name: 'Universal Speaker', icon: 'translate', description: 'Master 15 different travel-related skills.', rarity: 'legendary', category: 'culture', xpValue: 1000 },
  { id: 'leg_8', name: 'Storm Runner', icon: 'thunderstorm', description: 'Complete 10 missions during extreme weather protocols.', rarity: 'legendary', category: 'resilience', xpValue: 1000 },
  { id: 'leg_9', name: 'The Constant', icon: 'calendar_month', description: 'Broadcast an intent every day for 365 consecutive days.', rarity: 'legendary', category: 'resilience', xpValue: 1000 },
  { id: 'leg_10', name: 'Grand Architect', icon: 'architecture', description: 'Contribute 25 unique Rendezvous Points used by the community.', rarity: 'legendary', category: 'exploration', xpValue: 1000 },

  // EPIC (HARD - 400 XP)
  { id: 'ep_1', name: 'World Sovereign', icon: 'language', description: 'Visit 20 unique countries.', rarity: 'epic', category: 'exploration', xpValue: 400 },
  { id: 'ep_2', name: 'Trust Architect', icon: 'verified_user', description: 'Reach Trust Score 500.', rarity: 'epic', category: 'social', xpValue: 400 },
  { id: 'ep_3', name: 'Night Owl', icon: 'dark_mode', description: 'Complete 10 rendezvous between 2 AM and 5 AM.', rarity: 'epic', category: 'resilience', xpValue: 400 },
  { id: 'ep_4', name: 'High Altitude', icon: 'landscape', description: 'Rendezvous at an elevation above 4,000m.', rarity: 'epic', category: 'exploration', xpValue: 400 },
  { id: 'ep_5', name: 'Trans-Siberian', icon: 'train', description: 'Log a single train journey over 2,000km.', rarity: 'epic', category: 'logistics', xpValue: 400 },
  { id: 'ep_6', name: 'The Hive', icon: 'groups_3', description: 'Participate in a Pod with 20+ active members.', rarity: 'epic', category: 'group', xpValue: 400 },
  { id: 'ep_7', name: 'Lighthouse', icon: 'lightbulb_circle', description: 'Direct 50 lost travelers via Radar guidance.', rarity: 'epic', category: 'social', xpValue: 400 },
  { id: 'ep_8', name: 'Budget Master', icon: 'savings', description: 'Complete a cross-border trip on under $5/day.', rarity: 'epic', category: 'logistics', xpValue: 400 },
  { id: 'ep_9', name: 'Desert Phantom', icon: 'wb_sunny', description: 'Complete 5 rendezvous in over 40°C heat.', rarity: 'epic', category: 'resilience', xpValue: 400 },
  { id: 'ep_10', name: 'Cultural Scribe', icon: 'history_edu', description: 'Document 10 local traditions in the Pulse Feed.', rarity: 'epic', category: 'culture', xpValue: 400 },
  { id: 'ep_11', name: 'Map Legend', icon: 'map', description: 'Explore 500 unique grid sectors on Radar.', rarity: 'epic', category: 'exploration', xpValue: 400 },
  { id: 'ep_12', name: 'Sync Specialist', icon: 'sync', description: 'Maintain 10 simultaneous secure links.', rarity: 'epic', category: 'group', xpValue: 400 },
  { id: 'ep_13', name: 'Iron Lungs', icon: 'directions_bike', description: 'Cycle 100km in a single broadcast pulse.', rarity: 'epic', category: 'logistics', xpValue: 400 },
  { id: 'ep_14', name: 'The Unstoppable', icon: 'bolt', description: 'Complete 5 back-to-back Pod missions.', rarity: 'epic', category: 'resilience', xpValue: 400 },
  { id: 'ep_15', name: 'Bridge Builder', icon: 'handshake', description: 'Establish links between travelers from 10 different countries.', rarity: 'epic', category: 'social', xpValue: 400 },

  // RARE (MEDIUM - 150 XP)
  { id: 'ra_1', name: 'Pathmaker', icon: 'route', description: 'Create 10 Journey Intents.', rarity: 'rare', category: 'exploration', xpValue: 150 },
  { id: 'ra_2', name: 'Social Glue', icon: 'celebration', description: 'Host a Pod gathering of 5+ members.', rarity: 'rare', category: 'group', xpValue: 150 },
  { id: 'ra_3', name: 'Urban Scout', icon: 'location_city', description: 'Rendezvous in 5 different major capitals.', rarity: 'rare', category: 'exploration', xpValue: 150 },
  { id: 'ra_4', name: 'Reliable Signal', icon: 'network_check', description: 'Complete 5 missions with 0% delay.', rarity: 'rare', category: 'logistics', xpValue: 150 },
  { id: 'ra_5', name: 'Local Flavor', icon: 'restaurant', description: 'Try 20 different regional dishes.', rarity: 'rare', category: 'culture', xpValue: 150 },
  { id: 'ra_6', name: 'Border Hopper', icon: 'flight_takeoff', description: 'Cross 3 borders in 24 hours.', rarity: 'rare', category: 'logistics', xpValue: 150 },
  { id: 'ra_7', name: 'Trust Pillar', icon: 'verified', description: 'Receive 50 positive feedback entries.', rarity: 'rare', category: 'social', xpValue: 150 },
  { id: 'ra_8', name: 'Wilderness Link', icon: 'forest', description: 'Rendezvous in a low-signal zone.', rarity: 'rare', category: 'exploration', xpValue: 150 },
  { id: 'ra_9', name: 'Pack Mentality', icon: 'diversity_3', description: 'Join 10 different Pods in one month.', rarity: 'rare', category: 'group', xpValue: 150 },
  { id: 'ra_10', name: 'Chaos Pilot', icon: 'emergency', description: 'Successfully navigate a 12-hour transport disruption.', rarity: 'rare', category: 'resilience', xpValue: 150 },
  { id: 'ra_11', name: 'Shadow Scout', icon: 'visibility_off', description: 'Log 100km while in Stealth Mode.', rarity: 'rare', category: 'exploration', xpValue: 150 },
  { id: 'ra_12', name: 'Navigator', icon: 'navigation', description: 'Act as the official guide for 5 Pod missions.', rarity: 'rare', category: 'logistics', xpValue: 150 },
  { id: 'ra_13', name: 'Storyteller', icon: 'auto_stories', description: 'Upload 50 mission photos to the Pulse.', rarity: 'rare', category: 'culture', xpValue: 150 },
  { id: 'ra_14', name: 'Frequent Flyer', icon: 'flight', description: 'Log 5 international flights.', rarity: 'rare', category: 'logistics', xpValue: 150 },
  { id: 'ra_15', name: 'Diplomat', icon: 'public_off', description: 'Resolve a group conflict in the secure chat.', rarity: 'rare', category: 'group', xpValue: 150 },

  // COMMON (SIMPLE - 50 XP)
  { id: 'co_1', name: 'First Contact', icon: 'waving_hand', description: 'Create your first Journey Intent.', rarity: 'common', category: 'exploration', xpValue: 50 },
  { id: 'co_2', name: 'Pod Link', icon: 'group_add', description: 'Join your first travel Pod.', rarity: 'common', category: 'group', xpValue: 50 },
  { id: 'co_3', name: 'Signal Ready', icon: 'account_circle', description: 'Complete your Voyager Passport profile.', rarity: 'common', category: 'social', xpValue: 50 },
  { id: 'co_4', name: 'The Regular', icon: 'check_circle', description: 'Check in at your first Rendezvous point.', rarity: 'common', category: 'logistics', xpValue: 50 },
  { id: 'co_5', name: 'Talkative', icon: 'chat', description: 'Send 50 messages in a Pod chat.', rarity: 'common', category: 'group', xpValue: 50 },
  { id: 'co_6', name: 'Radar User', icon: 'radar', description: 'Filter Radar results for the first time.', rarity: 'common', category: 'exploration', xpValue: 50 },
  { id: 'co_7', name: 'New Skills', icon: 'school', description: 'Add your first skill to your Passport.', rarity: 'common', category: 'culture', xpValue: 50 },
  { id: 'co_8', name: 'On the Move', icon: 'directions_run', description: 'Track your first 5km of travel.', rarity: 'common', category: 'logistics', xpValue: 50 },
  { id: 'co_9', name: 'Safety First', icon: 'security', description: 'Enable Biometric protocols.', rarity: 'common', category: 'resilience', xpValue: 50 },
  { id: 'co_10', name: 'Trust Seeker', icon: 'star', description: 'Earn your first trust point from a peer.', rarity: 'common', category: 'social', xpValue: 50 },
];

export const MOCK_USER: UserProfile = {
  id: 'user-1',
  name: 'Alex Rivera',
  avatar: 'https://picsum.photos/seed/alex/200',
  level: 1,
  xp: 0,
  trustScore: 0,
  badges: ['co_1', 'co_2', 'ra_1', 'ep_1', 'leg_5'], 
  skills: ['Map Reading', 'Photography', 'Italian Speaking'],
  travelHistory: [
    { 
      destination: 'Amalfi Coast', 
      date: '2023-06', 
      role: 'Driver', 
      feedback: 'Excellent planning.', 
      coords: { lat: 40.6333, lng: 14.6029 },
      distanceKm: 420,
      strangersCount: 3,
      travelHours: 8.5
    },
    { 
      destination: 'Tokyo', 
      date: '2023-11', 
      role: 'Lead', 
      feedback: 'Perfect interactions.', 
      coords: { lat: 35.6762, lng: 139.6503 },
      distanceKm: 1200,
      strangersCount: 5,
      travelHours: 14
    }
  ]
};

export const MOCK_REQUESTER: UserProfile = {
  id: 'user-2',
  name: 'Sam Nomad',
  avatar: 'https://picsum.photos/seed/sam/200',
  level: 1,
  xp: 0,
  trustScore: 0,
  badges: ['co_1'],
  skills: ['Cooking'],
  travelHistory: []
};

export const MOCK_INTENTS: JourneyIntent[] = [
  {
    id: 'i1',
    userId: 'u101',
    destination: 'Swiss Alps',
    rendezvousPoint: 'Zurich HB Station',
    rendezvousCoords: { lat: 47.3781, lng: 8.5402 },
    destinationCoords: { lat: 46.5772, lng: 8.1633 },
    date: 'Oct 12',
    vibe: 'adventurous',
    travelMode: 'train',
    description: 'Looking for 2 people to hike up to the cabin with.'
  },
  {
    id: 'i2',
    userId: 'u102',
    destination: 'Lisbon Coast',
    rendezvousPoint: 'Belem Tower',
    rendezvousCoords: { lat: 38.6916, lng: -9.2160 },
    destinationCoords: { lat: 38.7071, lng: -9.1354 },
    date: 'Oct 15',
    vibe: 'relaxed',
    travelMode: 'bike',
    description: 'Cycling down the coast. Solo travelers welcome!'
  }
];

export const MOCK_PODS: Pod[] = [
  {
    id: 'pod-1',
    ownerId: 'user-1',
    name: 'Midnight Bali Merge',
    destination: 'Uluwatu, Bali',
    rendezvousPoint: 'Denpasar Airport',
    rendezvousCoords: { lat: -8.7482, lng: 115.1672 },
    destinationCoords: { lat: -8.8291, lng: 115.0849 },
    expiresAt: new Date(Date.now() + 86400000).toISOString(),
    members: [MOCK_USER],
    messages: []
  }
];

export const COLORS = {
  primary: 'indigo-500',
  secondary: 'orange-500',
  background: 'slate-950',
  card: 'slate-900',
  accent: 'emerald-400'
};
