
"use client";

import { TrendingUp, Users, Gift, Target } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: 'trending' | 'users' | 'gift' | 'target';
  trend?: string;
}

export function StatsCard({ title, value, icon, trend }: StatsCardProps) {
  const getIcon = () => {
    const iconClass = "w-6 h-6 text-accent";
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

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted mb-1">{title}</p>
          <p className="text-2xl font-bold text-text">{value}</p>
          {trend && (
            <p className="text-sm text-success mt-1">{trend}</p>
          )}
        </div>
        {getIcon()}
      </div>
    </div>
  );
}
