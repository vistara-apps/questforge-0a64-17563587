
"use client";

import { LeaderboardEntry as LeaderboardEntryType } from "../types";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntryProps {
  entry: LeaderboardEntryType;
  isCurrentUser?: boolean;
}

export function LeaderboardEntry({ entry, isCurrentUser = false }: LeaderboardEntryProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-warning" />;
      case 2:
        return <Medal className="w-5 h-5 text-muted" />;
      case 3:
        return <Award className="w-5 h-5 text-warning" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted">#{rank}</span>;
    }
  };

  return (
    <div className={`leaderboard-entry ${isCurrentUser ? 'ring-2 ring-accent/50 bg-accent/10' : ''}`}>
      <div className="flex items-center gap-md">
        {getRankIcon(entry.rank)}
        <div>
          <p className="font-medium text-text">{entry.username}</p>
          <p className="text-sm text-muted">{entry.score} points</p>
        </div>
      </div>
      
      {isCurrentUser && (
        <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">You</span>
      )}
    </div>
  );
}
