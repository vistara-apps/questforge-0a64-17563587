
export interface User {
  userId: string;
  username: string;
  points: number;
  achievements: string[];
}

export interface Mission {
  missionId: string;
  streamerId: string;
  title: string;
  description: string;
  startTimestamp: number;
  endTimestamp: number;
  rewardTokenAddress: string;
  rewardAmount: string;
  taskRequirements: string;
  verificationLogic: string;
  status: 'Active' | 'Completed' | 'Cancelled';
  participants: number;
  maxParticipants?: number;
}

export interface Reward {
  rewardId: string;
  missionId: string;
  claimedByUserId: string;
  rewardType: 'Token' | 'NFT';
  rewardContractAddress: string;
  tokenId?: string;
  transactionHash?: string;
  claimedTimestamp: number;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  score: number;
  rank: number;
}

export interface Leaderboard {
  leaderboardId: string;
  missionId: string;
  ranking: LeaderboardEntry[];
}
