
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppTab, UserProfile, Pod, JourneyIntent, TravelHistoryEntry, LocationIntel, ActiveMission, JoinRequest } from './types';
import { MOCK_USER, MOCK_PODS, BADGE_DATABASE, MOCK_REQUESTER } from './constants';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ChatView from './components/ChatView';
import ProfileView from './components/ProfileView';
import DiscoverView from './components/DiscoverView';
import SearchView from './components/SearchView';
import IntentModal from './components/IntentModal';
import SettingsModal from './components/SettingsModal';
import { getSectorIntel, getMeetupPointSuggestion } from './geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [pods, setPods] = useState<Pod[]>(MOCK_PODS);
  const [intents, setIntents] = useState<JourneyIntent[]>([]);
  const [userCurrentIntent, setUserCurrentIntent] = useState<JourneyIntent | null>(null);
  const [isIntentModalOpen, setIsIntentModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeMission, setActiveMission] = useState<ActiveMission | null>(null);
  const [incomingRequests, setIncomingRequests] = useState<JoinRequest[]>([]);
  
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null);
  const [locationIntel, setLocationIntel] = useState<LocationIntel | null>(null);

  // Initial Location Tracking
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    }, (err) => console.warn("Location tracking limited", err), {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000
    });
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // AI Sector Intel
  useEffect(() => {
    if (coords) {
      getSectorIntel(coords.lat, coords.lng).then(intel => setLocationIntel(intel));
    }
  }, [coords?.lat, coords?.lng]);

  // Mock Request Generator for interactive demo
  useEffect(() => {
    const timer = setTimeout(() => {
      if (incomingRequests.length === 0 && !activeMission) {
        setIncomingRequests([{
          id: 'mock-req-1',
          podId: 'none',
          podName: 'Direct Voyager Link',
          requester: { ...MOCK_REQUESTER, name: 'Sasha Nomad' },
          status: 'pending'
        }]);
      }
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const handleCreateIntent = (intent: JourneyIntent) => {
    setIntents(prev => [...prev, intent]);
    setUserCurrentIntent(intent);
    setIsIntentModalOpen(false);
    setUser(u => ({ ...u, xp: u.xp + 50 }));
    // Automatically switch to map to show co-travelers
    setActiveTab(AppTab.DISCOVER);
  };

  const handleSendSyncRequest = (targetUserId: string, intentId: string) => {
    console.log(`Sync request transmitted to ${targetUserId}`);
    setUser(u => ({ ...u, xp: u.xp + 10 }));
  };

  const handleAcceptRequest = async (reqId: string) => {
    const req = incomingRequests.find(r => r.id === reqId);
    if (!req) return;

    setIncomingRequests(prev => prev.filter(r => r.id !== reqId));
    setActiveTab(AppTab.DISCOVER);

    const meetup = await getMeetupPointSuggestion(user.name, req.requester.name, userCurrentIntent?.destination || "Active Sector");
    const userLoc = coords || { lat: 17.3850, lng: 78.4867 };
    const rendezvousCoords = { lat: userLoc.lat + 0.003, lng: userLoc.lng + 0.003 };

    setActiveMission({
      peer: req.requester,
      landmark: meetup.landmark,
      tacticalReason: meetup.tacticalReason,
      estimatedSyncTime: meetup.estimatedSyncTime,
      rendezvousCoords,
      status: 'en-route'
    });
    
    setUser(u => ({ ...u, xp: u.xp + 100 }));
  };

  const isFixedView = activeTab === AppTab.CHAT || activeTab === AppTab.DISCOVER || activeTab === AppTab.SEARCH;

  return (
    <div className="flex flex-col h-screen bg-[#1C1B1F] text-[#E6E1E5] max-w-md mx-auto relative overflow-hidden shadow-2xl">
      <header className="px-6 py-4 flex justify-between items-center bg-[#1C1B1F] shrink-0 z-40 border-b border-white/5">
        <div className="flex flex-col">
          <h1 className="text-xl font-black tracking-tighter text-[#D0BCFF] leading-none">MWOs</h1>
          {locationIntel && (
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[8px] font-black uppercase tracking-widest text-[#938F99]">{locationIntel.sectorName}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab(AppTab.DISCOVER)}
            className="relative w-10 h-10 rounded-full bg-[#2B2930] flex items-center justify-center border border-[#49454F] active:scale-90 transition-transform"
          >
            <span className="material-symbols-rounded text-xl text-[#D0BCFF]">notifications</span>
            {incomingRequests.length > 0 && (
              <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-400 rounded-full border border-[#1C1B1F]"></div>
            )}
          </button>
        </div>
      </header>

      <main className={`flex-1 relative ${isFixedView ? 'overflow-hidden' : 'overflow-y-auto'}`}>
        {activeTab === AppTab.HOME && <HomeView user={user} pods={pods} onAddIntent={() => setIsIntentModalOpen(true)} locationIntel={locationIntel} />}
        {activeTab === AppTab.SEARCH && <SearchView />}
        {activeTab === AppTab.DISCOVER && (
          <DiscoverView 
            intents={intents} 
            user={user} 
            activeMission={activeMission} 
            incomingRequests={incomingRequests}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={(id) => setIncomingRequests(prev => prev.filter(r => r.id !== id))}
            userCurrentIntent={userCurrentIntent}
            onSendSyncRequest={handleSendSyncRequest}
          />
        )}
        {activeTab === AppTab.CHAT && (
          <ChatView 
            pods={pods} 
            userId={user.id} 
            onAddXP={(amt) => setUser(u => ({...u, xp: u.xp + amt}))} 
            onEngageMission={(m) => { setActiveMission(m); setActiveTab(AppTab.DISCOVER); }} 
          />
        )}
        {activeTab === AppTab.PROFILE && <ProfileView user={user} />}
      </main>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {isIntentModalOpen && (
        <IntentModal onClose={() => setIsIntentModalOpen(false)} onSubmit={handleCreateIntent} userId={user.id} />
      )}
      {isSettingsOpen && (
        <SettingsModal user={user} onClose={() => setIsSettingsOpen(false)} onUpdateUser={(u) => setUser(prev => ({...prev, ...u}))} />
      )}
    </div>
  );
};

export default App;
