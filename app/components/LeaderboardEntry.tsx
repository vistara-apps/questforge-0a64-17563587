"use client";

import { LeaderboardEntry as LeaderboardEntryType } from "../types";
import { Trophy, Medal, Award, Star } from "lucide-react";

interface LeaderboardEntryProps {
  entry: LeaderboardEntryType;
  isCurrentUser?: boolean;
}

export function LeaderboardEntry({ entry, isCurrentUser = false }: LeaderboardEntryProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <div className="w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-warning" />
          </div>
        );
      case 2:
        return (
          <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center">
            <Medal className="w-4 h-4 text-muted" />
          </div>
        );
      case 3:
        return (
          <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center">
            <Award className="w-4 h-4 text-warning" />
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center">
            <span className="text-sm font-bold text-muted">#{rank}</span>
          </div>
        );
    }
  };

  // Calculate score bar width (assuming max score is around 1500)
  const scorePercentage = Math.min(100, Math.round((entry.score / 1500) * 100));

  return (
    <div className={`leaderboard-entry ${isCurrentUser ? 'ring-2 ring-accent/50 bg-accent/10' : ''}`}>
      <div className="flex items-center gap-md">
        {getRankIcon(entry.rank)}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="font-medium text-text">{entry.username}</p>
            <p className="text-sm font-semibold">{entry.score}</p>
          </div>
          
          <div className="mt-xs">
            <div className="w-full bg-border rounded-full h-1.5">
              <div 
                className="h-1.5 rounded-full bg-accent"
                style={{ width: `${scorePercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      {isCurrentUser && (
        <div className="flex items-center ml-sm">
          <span className="badge-accent flex items-center">
            <Star className="w-3 h-3 mr-1" />
            You
          </span>
        </div>
      )}
    </div>
  );
}
