"use client";

import { TrendingUp, Users, Gift, Target, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: 'trending' | 'users' | 'gift' | 'target';
  trend?: string;
}

export function StatsCard({ title, value, icon, trend }: StatsCardProps) {
  const getIcon = () => {
    const iconClass = "w-10 h-10 p-2 rounded-lg bg-primary/10 text-primary";
    switch (icon) {
      case 'trending':
        return <TrendingUp className={iconClass} />;
      case 'users':
        return <Users className={iconClass} />;
      case 'gift':
        return <Gift className={iconClass} />;
      case 'target':
        return <Target className={iconClass} />;
    }
  };

  // Determine if trend is positive or negative
  const isTrendPositive = trend?.includes('+');

  return (
    <div className="card card-hover">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-small text-muted mb-xs">{title}</p>
          <p className="text-2xl font-bold text-text">{value}</p>
          {trend && (
            <p className={`text-xs flex items-center mt-xs ${isTrendPositive ? 'text-success' : 'text-error'}`}>
              {isTrendPositive ? (
                <ArrowUpRight className="w-3 h-3 mr-1" />
              ) : (
                <ArrowDownRight className="w-3 h-3 mr-1" />
              )}
              {trend}
            </p>
          )}
        </div>
        {getIcon()}
      </div>
    </div>
  );
}
