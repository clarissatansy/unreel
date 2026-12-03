import type { Screen } from './types'

export interface Step {
  screen: Screen
  num: string
  title: string
  sub: string
}

export const STEPS: Step[] = [
  { screen: 'onb-welcome', num: '1', title: 'Onboarding', sub: 'Connect, limit, plan, friends' },
  { screen: 'home', num: '2', title: 'Tonight, 11:42 PM', sub: 'Open TikTok to see the pause' },
  { screen: 'limit', num: '3', title: 'Limit reached', sub: 'Apps pause, replacement starts' },
  { screen: 'extra', num: '4', title: 'Ask for extra time', sub: 'Points, delay, guardrails' },
  { screen: 'shuffle', num: '5', title: 'Cognitive shuffle', sub: 'The replacement playing' },
  { screen: 'morning', num: '6', title: 'Next morning', sub: 'Sleep gained, points, streak' },
  { screen: 'leaderboard', num: '7', title: 'Friend leaderboard', sub: 'Dream Team ranking' },
]
