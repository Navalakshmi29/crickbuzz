export type MatchFormat = 'T20' | 'ODI' | 'TEST';
export type MatchStatus = 'upcoming' | 'live' | 'innings_break' | 'completed';
export type WicketType = 'bowled' | 'caught' | 'lbw' | 'run_out' | 'stumped' | 'hit_wicket';
export type ExtraType = 'none' | 'wide' | 'no_ball' | 'bye' | 'leg_bye';

export interface TeamInfo {
  code: string;
  name: string;
  shortName: string;
  color: string;
}

export interface PlayerBattingStats {
  playerId: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  dismissalText?: string;
  isOnStrike?: boolean;
}

export interface PlayerBowlingStats {
  playerId: string;
  name: string;
  overs: number;
  ballsBowled: number;
  maidens: number;
  runsConceded: number;
  wickets: number;
  economy: number;
  isActiveBowler?: boolean;
}

export interface InningsState {
  inningsNumber: 1 | 2;
  battingTeamCode: string;
  bowlingTeamCode: string;
  runs: number;
  wickets: number;
  overs: number;
  ballsBowled: number;
  extras: number;
  runRate: number;
  target?: number;
  requiredRunRate?: number;
  batters: PlayerBattingStats[];
  bowlers: PlayerBowlingStats[];
  recentBalls: string[];
}

export interface MatchSummary {
  id: string;
  slug: string;
  seriesName: string;
  venue: string;
  format: MatchFormat;
  maxOvers: number;
  status: MatchStatus;
  teamA: TeamInfo;
  teamB: TeamInfo;
  tossSummary: string;
  statusNote: string;
  currentInnings: 1 | 2;
  innings: InningsState[];
  startTime: string;
  updatedAt: string;
}

export interface BallEvent {
  id: string;
  matchId: string;
  inningsNumber: 1 | 2;
  overNumber: number;
  ballNumber: number;
  overLabel: string;
  batterName: string;
  bowlerName: string;
  runsOffBat: number;
  extraRuns: number;
  totalRuns: number;
  extraType: ExtraType;
  isBoundaryFour: boolean;
  isBoundarySix: boolean;
  isWicket: boolean;
  wicketType?: WicketType;
  commentaryText: string;
  timestamp: string;
}

export interface MatchDetailResponse {
  match: MatchSummary;
  commentary: BallEvent[];
}
