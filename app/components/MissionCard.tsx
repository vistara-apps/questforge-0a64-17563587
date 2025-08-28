"use client";

import { Mission } from "../types";
import { Clock, Users, Gift, CheckCircle, ArrowRight, Zap } from "lucide-react";

interface MissionCardProps {
  mission: Mission;
  variant: 'active' | 'completed';
  onParticipate?: (missionId: string) => void;
  onClaim?: (missionId: string) => void;
}

export function MissionCard({ mission, variant, onParticipate, onClaim }: MissionCardProps) {
  const isActive = variant === 'active';
  const timeLeft = mission.endTimestamp - Date.now();
  const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24));
  
  const cardClass = isActive ? 'mission-card-active' : 'mission-card-completed';
  const statusBadge = isActive ? (
    <span className="badge-primary">
      <Zap className="w-3 h-3 mr-1" />
      Active
    </span>
  ) : (
    <span className="badge-success">
      <CheckCircle className="w-3 h-3 mr-1" />
      Completed
    </span>
  );

  // Calculate progress percentage for active missions
  const progressPercentage = isActive 
    ? Math.min(100, Math.round((mission.participants / (mission.maxParticipants || 100)) * 100))
    : 100;

  return (
    <div className={`${cardClass} animate-fade-in`}>
      <div className="flex items-start justify-between mb-md">
        <div className="flex-1">
          {statusBadge}
          <h3 className="text-title text-text mt-sm mb-xs">{mission.title}</h3>
          <p className="text-small text-muted line-clamp-2">{mission.description}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-md mb-md">
        <div className="flex flex-col">
          <span className="text-small text-muted mb-xs flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            Time
          </span>
          <span className="text-sm font-medium">
            {isActive ? `${daysLeft}d left` : 'Completed'}
          </span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-small text-muted mb-xs flex items-center">
            <Users className="w-3 h-3 mr-1" />
            Participants
          </span>
          <span className="text-sm font-medium">
            {mission.participants}{mission.maxParticipants ? `/${mission.maxParticipants}` : ''}
          </span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-small text-muted mb-xs flex items-center">
            <Gift className="w-3 h-3 mr-1" />
            Reward
          </span>
          <span className="text-sm font-medium">{mission.rewardAmount}</span>
        </div>
      </div>
      
      {/* Progress bar for participation */}
      <div className="mb-lg">
        <div className="w-full bg-border rounded-full h-2 mb-xs">
          <div 
            className={`h-2 rounded-full ${isActive ? 'bg-accent' : 'bg-success'}`}
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-muted text-right">
          {progressPercentage}% {isActive ? 'filled' : 'completed'}
        </p>
      </div>
      
      <div className="flex gap-sm">
        {isActive ? (
          <button 
            className="btn-accent flex-1 flex items-center justify-center"
            onClick={() => onParticipate?.(mission.missionId)}
          >
            <Zap className="w-4 h-4 mr-sm" />
            Join Mission
          </button>
        ) : (
          <button 
            className="btn-primary flex-1 flex items-center justify-center"
            onClick={() => onClaim?.(mission.missionId)}
          >
            <Gift className="w-4 h-4 mr-sm" />
            Claim Reward
          </button>
        )}
        
        <button className="btn-secondary flex items-center justify-center px-md">
          Details
          <ArrowRight className="w-4 h-4 ml-xs" />
        </button>
      </div>
    </div>
  );
}
