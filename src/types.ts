export type Screen =
  | 'onb-welcome'
  | 'onb-limit'
  | 'onb-plan'
  | 'onb-friends'
  | 'home'
  | 'winddown'
  | 'shuffle'
  | 'limit'
  | 'extra'
  | 'morning'
  | 'leaderboard'

export type Replacement = 'shuffle' | 'video' | 'audio' | 'meditation'

export interface Member {
  name: string
  status: 'Joined' | 'Invited'
}

export interface LeaderboardEntry {
  name: string
  points: number
  isMe?: boolean
}

export interface AppData {
  healthConnected: boolean
  screenTimeConnected: boolean
  usualMinutes: number
  limitMinutes: number
  pointsBank: number
  pointsMax: number
  streak: number
  bestStreak: number
  windDownTime: string
  bedtime: string
  replacement: Replacement
  groupName: string
  members: Member[]
  leaderboard: LeaderboardEntry[]
  week: number
  totalWeeks: number
  minutesSavedLastNight: number
  sleptLastNight: string
  sleptDeltaMinutes: number
  sleepGoalHours: number
}

export const DEFAULT_DATA: AppData = {
  healthConnected: true,
  screenTimeConnected: false,
  usualMinutes: 40,
  limitMinutes: 20,
  pointsBank: 940,
  pointsMax: 1000,
  streak: 6,
  bestStreak: 8,
  windDownTime: '11:30 PM',
  bedtime: '12:30 AM',
  replacement: 'shuffle',
  groupName: '3rd Floor Dream Team',
  members: [
    { name: 'Maya', status: 'Joined' },
    { name: 'Jordan', status: 'Joined' },
    { name: 'Sam', status: 'Invited' },
  ],
  leaderboard: [
    { name: 'Maya', points: 980 },
    { name: 'You', points: 940, isMe: true },
    { name: 'Jordan', points: 910 },
    { name: 'Sam', points: 870 },
    { name: 'Priya', points: 810 },
  ],
  week: 6,
  totalWeeks: 14,
  minutesSavedLastNight: 20,
  sleptLastNight: '6h 25m',
  sleptDeltaMinutes: 20,
  sleepGoalHours: 7,
}
