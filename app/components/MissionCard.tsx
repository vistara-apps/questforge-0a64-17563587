
"use client";

import { Mission } from "../types";
import { Clock, Users, Gift, CheckCircle } from "lucide-react";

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

  return (
    <div className={`${cardClass} animate-fade-in`}>
      <div className="flex items-start justify-between mb-md">
        <div className="flex-1">
          <h3 className="text-display text-text mb-sm">{mission.title}</h3>
          <p className="text-body text-muted line-clamp-2">{mission.description}</p>
        </div>
        {!isActive && (
          <CheckCircle className="text-success w-6 h-6 ml-sm flex-shrink-0" />
        )}
      </div>
      
      <div className="grid grid-cols-3 gap-md mb-lg">
        <div className="flex items-center text-muted">
          <Clock className="w-4 h-4 mr-1" />
          <span className="text-sm">
            {isActive ? `${daysLeft}d left` : 'Completed'}
          </span>
        </div>
        
        <div className="flex items-center text-muted">
          <Users className="w-4 h-4 mr-1" />
          <span className="text-sm">{mission.participants}</span>
        </div>
        
        <div className="flex items-center text-muted">
          <Gift className="w-4 h-4 mr-1" />
          <span className="text-sm">{mission.rewardAmount}</span>
        </div>
      </div>
      
      <div className="flex gap-sm">
        {isActive ? (
          <button 
            className="btn-primary flex-1"
            onClick={() => onParticipate?.(mission.missionId)}
          >
            Join Mission
          </button>
        ) : (
          <button 
            className="btn-secondary flex-1"
            onClick={() => onClaim?.(mission.missionId)}
          >
            Claim Reward
          </button>
        )}
        
        <button className="btn-secondary px-md">
          View Details
        </button>
      </div>
    </div>
  );
}
