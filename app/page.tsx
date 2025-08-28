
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
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-display text-text">QuestForge</h1>
            <p className="text-sm text-muted">Forge Your Path</p>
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
      <div className="flex bg-surface rounded-lg p-1 mb-lg">
        <button
          onClick={() => setActiveTab('missions')}
          className={`flex-1 px-md py-sm rounded-md text-sm font-medium transition-all ${
            activeTab === 'missions'
              ? 'bg-accent text-white shadow-card'
              : 'text-muted hover:text-text'
          }`}
        >
          Missions
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex-1 px-md py-sm rounded-md text-sm font-medium transition-all ${
            activeTab === 'leaderboard'
              ? 'bg-accent text-white shadow-card'
              : 'text-muted hover:text-text'
          }`}
        >
          <Trophy className="w-4 h-4 inline mr-1" />
          Leaderboard
        </button>
      </div>

      {/* Create Mission Button */}
      <button
        onClick={() => setShowCreateForm(true)}
        className="btn-primary w-full mb-lg flex items-center justify-center gap-sm"
      >
        <Plus className="w-4 h-4" />
        Create Mission
      </button>

      {/* Content */}
      {activeTab === 'missions' && (
        <div className="space-y-lg">
          {missionsLoading ? (
            <div className="text-center py-xl">
              <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-md"></div>
              <p className="text-muted">Loading missions...</p>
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
                <div className="text-center py-xl">
                  <Target className="w-12 h-12 text-muted mx-auto mb-md" />
                  <p className="text-muted">No missions available</p>
                  <p className="text-sm text-muted">Create your first mission to get started!</p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="space-y-md">
          {leaderboardLoading ? (
            <div className="text-center py-xl">
              <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-md"></div>
              <p className="text-muted">Loading leaderboard...</p>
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
      <footer className="mt-2xl pt-lg flex justify-center border-t border-border">
        <button
          className="btn-secondary text-xs"
          onClick={() => openUrl("https://base.org/builders/minikit")}
        >
          Built on Base with MiniKit
        </button>
      </footer>
    </div>
  );
}
