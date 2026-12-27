export const ROUTES = {
  HOME: '/',
  MATCH_CENTER: (matchId = ':matchId'): string => `/matches/${matchId}`,
  PREDICTIONS: '/predictions',
  LEADERBOARD: '/leaderboard',
  ASSISTANT: '/assistant',
  LOGIN: '/login',
  REGISTER: '/register',
} as const;
