"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import { useEffect, useState, useMemo, useCallback } from "react";
import { WalletConnector } from "./components/WalletConnector";
import { MissionCard } from "./components/MissionCard";
import { LeaderboardEntry } from "./components/LeaderboardEntry";
import { CreateMissionForm } from "./components/CreateMissionForm";
import { StatsCard } from "./components/StatsCard";
import { useMissions } from "./hooks/useMissions";
import { useLeaderboard } from "./hooks/useLeaderboard";
import { Plus, Trophy, Target, Zap } from "lucide-react";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'missions' | 'leaderboard' | 'create'>('missions');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const {
    missions,
    activeMissions,
    completedMissions,
    loading: missionsLoading,
    createMission,
    participateInMission,
  } = useMissions();

  const {
    leaderboard,
    loading: leaderboardLoading,
    currentUser,
  } = useLeaderboard();

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="btn-secondary text-accent p-2"
        >
          <Plus className="w-4 h-4" />
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center gap-1 text-sm font-medium text-success animate-fade-in">
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  const handleCreateMission = (missionData: any) => {
    createMission(missionData);
    setShowCreateForm(false);
    setActiveTab('missions');
  };

  const handleParticipate = (missionId: string) => {
    participateInMission(missionId);
    // In a real app, this would trigger on-chain transaction
  };

  const handleClaimReward = (missionId: string) => {
    // In a real app, this would trigger reward claim transaction
    console.log('Claiming reward for mission:', missionId);
  };

  if (showCreateForm) {
    return (
      <div className="frame-container">
        <CreateMissionForm
          onSubmit={handleCreateMission}
          onCancel={() => setShowCreateForm(false)}
        />
      </div>
    );
  }

  return (
    <div className="frame-container">
      {/* Header */}
      <header className="flex justify-between items-center mb-lg">
        <div className="flex items-center gap-md">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center shadow-glow">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-display text-text">QuestForge</h1>
            <p className="text-small text-muted flex items-center">
              <Zap className="w-3 h-3 mr-1 text-accent" />
              Forge Your Path
            </p>
          </div>
        </div>
        <div className="flex items-center gap-sm">
          <WalletConnector variant="disconnected" />
          {saveFrameButton}
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-md mb-lg">
        <StatsCard
          title="Active Missions"
          value={activeMissions.length}
          icon="target"
        />
        <StatsCard
          title="Total Rewards"
          value="150 USDC"
          icon="gift"
          trend="+12% this week"
        />
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-surface rounded-lg p-1 mb-lg shadow-card">
        <button
          onClick={() => setActiveTab('missions')}
          className={`flex-1 px-md py-sm rounded-md text-sm font-medium transition-all flex items-center justify-center gap-sm ${
            activeTab === 'missions'
              ? 'bg-accent text-white shadow-card'
              : 'text-muted hover:text-text hover:bg-surface-hover'
          }`}
        >
          <Target className="w-4 h-4" />
          Missions
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 px-md py-sm rounded-md text-sm font-medium transition-all flex items-center justify-center gap-sm ${
            activeTab === 'leaderboard'
              ? 'bg-accent text-white shadow-card'
              : 'text-muted hover:text-text hover:bg-surface-hover'
          }`}
        >
          <Trophy className="w-4 h-4" />
          Leaderboard
        </button>
      </div>

      {/* Create Mission Button */}
      <button
        onClick={() => setShowCreateForm(true)}
        className="btn-accent w-full mb-lg flex items-center justify-center gap-sm shadow-glow"
      >
        <Plus className="w-4 h-4" />
        Create New Mission
      </button>

      {/* Content */}
      {activeTab === 'missions' && (
        <div className="space-y-lg">
          {missionsLoading ? (
            <div className="space-y-md">
              {[1, 2].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="flex items-start justify-between mb-md">
                    <div className="flex-1">
                      <div className="skeleton w-24 h-5 mb-sm"></div>
                      <div className="skeleton w-3/4 h-7 mb-xs"></div>
                      <div className="skeleton w-full h-4"></div>
                      <div className="skeleton w-2/3 h-4 mt-xs"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-md mb-md">
                    <div className="flex flex-col">
                      <div className="skeleton w-12 h-3 mb-xs"></div>
                      <div className="skeleton w-16 h-5"></div>
                    </div>
                    <div className="flex flex-col">
                      <div className="skeleton w-12 h-3 mb-xs"></div>
                      <div className="skeleton w-16 h-5"></div>
                    </div>
                    <div className="flex flex-col">
                      <div className="skeleton w-12 h-3 mb-xs"></div>
                      <div className="skeleton w-16 h-5"></div>
                    </div>
                  </div>
                  
                  <div className="skeleton w-full h-2 mb-xs rounded-full"></div>
                  
                  <div className="flex gap-sm mt-lg">
                    <div className="skeleton w-3/4 h-10 rounded-md"></div>
                    <div className="skeleton w-1/4 h-10 rounded-md"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Active Missions */}
              {activeMissions.length > 0 && (
                <div>
                  <div className="flex items-center gap-sm mb-md">
                    <Zap className="w-5 h-5 text-success" />
                    <h2 className="text-xl font-bold text-text">Active Missions</h2>
                  </div>
                  <div className="space-y-md">
                    {activeMissions.map((mission) => (
                      <MissionCard
                        key={mission.missionId}
                        mission={mission}
                        variant="active"
                        onParticipate={handleParticipate}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Completed Missions */}
              {completedMissions.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-text mb-md">Completed Missions</h2>
                  <div className="space-y-md">
                    {completedMissions.map((mission) => (
                      <MissionCard
                        key={mission.missionId}
                        mission={mission}
                        variant="completed"
                        onClaim={handleClaimReward}
                      />
                    ))}
                  </div>
                </div>
              )}

              {missions.length === 0 && (
                <div className="text-center py-xl bg-surface rounded-lg border border-border p-lg">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-md">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-title mb-xs">No Missions Available</h3>
                  <p className="text-small text-muted mb-lg max-w-sm mx-auto">Create your first mission to start engaging with your community!</p>
                  <button 
                    onClick={() => setShowCreateForm(true)}
                    className="btn-accent inline-flex items-center gap-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Create First Mission
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="space-y-md">
          {leaderboardLoading ? (
            <div className="space-y-md">
              <div className="flex items-center gap-sm mb-md">
                <div className="skeleton w-5 h-5 rounded-full"></div>
                <div className="skeleton w-40 h-6 rounded"></div>
              </div>
              
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="leaderboard-entry animate-pulse">
                  <div className="flex items-center gap-md w-full">
                    <div className="skeleton w-8 h-8 rounded-full"></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="skeleton w-32 h-5 rounded"></div>
                        <div className="skeleton w-12 h-4 rounded"></div>
                      </div>
                      <div className="skeleton w-full h-1.5 mt-xs rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="flex items-center gap-sm mb-md">
                <Trophy className="w-5 h-5 text-warning" />
                <h2 className="text-xl font-bold text-text">Top Contributors</h2>
              </div>
              {leaderboard.map((entry) => (
                <LeaderboardEntry
                  key={entry.userId}
                  entry={entry}
                  isCurrentUser={entry.userId === currentUser}
                />
              ))}
            </>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="mt-2xl pt-lg flex flex-col items-center border-t border-border">
        <button
          className="btn-outline text-xs flex items-center gap-sm mb-sm"
          onClick={() => openUrl("https://base.org/builders/minikit")}
        >
          <img src="https://base.org/favicon.ico" alt="Base" className="w-4 h-4" />
          Built on Base with MiniKit
        </button>
        <p className="text-xs text-muted">© 2025 QuestForge. All rights reserved.</p>
      </footer>
    </div>
  );
}
