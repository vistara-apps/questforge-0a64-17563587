
"use client";

import { useState, useEffect } from "react";
import { LeaderboardEntry } from "../types";

// Mock leaderboard data
const mockLeaderboard: LeaderboardEntry[] = [
  { userId: "user1", username: "CryptoHunter", score: 1250, rank: 1 },
  { userId: "user2", username: "DeFiMaster", score: 1100, rank: 2 },
  { userId: "user3", username: "NFTCollector", score: 950, rank: 3 },
  { userId: "user4", username: "BaseBuilder", score: 800, rank: 4 },
  { userId: "user5", username: "QuestSeeker", score: 750, rank: 5 },
];

export function useLeaderboard(missionId?: string) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser] = useState("user4"); // Mock current user

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setLeaderboard(mockLeaderboard);
      setLoading(false);
    }, 800);
  }, [missionId]);

  return {
    leaderboard,
    loading,
    currentUser,
  };
}
