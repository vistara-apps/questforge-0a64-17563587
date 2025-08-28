"use client";

import { useState, useEffect } from "react";
import { Mission } from "../types";

// Mock data for demonstration
const mockMissions: Mission[] = [
  {
    missionId: "1",
    streamerId: "streamer1",
    title: "Farcaster Cast Challenge",
    description: "Cast about your favorite Base dApp with #QuestForge hashtag",
    startTimestamp: Date.now() - 86400000,
    endTimestamp: Date.now() + 604800000,
    rewardTokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    rewardAmount: "10 USDC",
    taskRequirements: "Cast with #QuestForge hashtag",
    verificationLogic: "Check for cast with hashtag",
    status: "Active",
    participants: 42,
    maxParticipants: 100,
  },
  {
    missionId: "2",
    streamerId: "streamer2",
    title: "NFT Collection Quest",
    description: "Mint from the featured collection and show proof on Base",
    startTimestamp: Date.now() - 172800000,
    endTimestamp: Date.now() + 432000000,
    rewardTokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    rewardAmount: "25 USDC",
    taskRequirements: "Mint NFT from collection",
    verificationLogic: "Check NFT ownership",
    status: "Active",
    participants: 18,
    maxParticipants: 50,
  },
  {
    missionId: "3",
    streamerId: "streamer1",
    title: "DeFi Interaction",
    description: "Complete a swap on Base DEX with minimum 0.01 ETH value",
    startTimestamp: Date.now() - 259200000,
    endTimestamp: Date.now() - 86400000,
    rewardTokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    rewardAmount: "15 USDC",
    taskRequirements: "Swap minimum 0.01 ETH",
    verificationLogic: "Check swap transaction",
    status: "Completed",
    participants: 67,
    maxParticipants: 75,
  },
];

export function useMissions() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMissions(mockMissions);
      setLoading(false);
    }, 1000);
  }, []);

  const activeMissions = missions.filter(m => m.status === 'Active');
  const completedMissions = missions.filter(m => m.status === 'Completed');

  const createMission = (missionData: Partial<Mission>) => {
    // Create a base mission object with default values
    const baseDefaults = {
      missionId: Date.now().toString(),
      streamerId: "current-user",
      startTimestamp: Date.now(),
      endTimestamp: Date.now() + 604800000, // 7 days from now
      status: "Active",
      participants: 0,
      maxParticipants: 100,
    };
    
    // Merge the base defaults with provided mission data
    const newMission: Mission = {
      ...baseDefaults,
      ...missionData,
    } as Mission;
    
    setMissions(prev => [newMission, ...prev]);
  };

  const participateInMission = (missionId: string) => {
    setMissions(prev => prev.map(mission => 
      mission.missionId === missionId 
        ? { ...mission, participants: mission.participants + 1 }
        : mission
    ));
  };

  return {
    missions,
    activeMissions,
    completedMissions,
    loading,
    createMission,
    participateInMission,
  };
}
