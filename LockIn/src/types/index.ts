export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  streak: number;
  totalLocksReceived: number;
  totalLocksSent: number;
  isPro: boolean;
  createdAt: string;
}

export interface LockGroup {
  id: string;
  name: string;
  emoji: string;
  members: GroupMember[];
  createdAt: string;
  inviteCode: string;
}

export interface GroupMember {
  user: User;
  role: 'admin' | 'member';
  isLocked: boolean;
  currentLock?: ActiveLock;
  todayScreenTime: number; // minutes
}

export interface ActiveLock {
  id: string;
  lockedBy: User;
  lockedUser: User;
  groupId: string;
  message: string;
  messageType: 'text' | 'meme' | 'voice' | 'ai_roast';
  mediaUrl?: string;
  duration: number; // minutes
  startedAt: string;
  endsAt: string;
  mercyRequested: boolean;
  mercyVotes: { userId: string; vote: boolean }[];
}

export interface ScreenTimeStats {
  date: string;
  totalMinutes: number;
  appBreakdown: AppUsage[];
}

export interface AppUsage {
  appName: string;
  appIcon?: string;
  minutes: number;
  category: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}
