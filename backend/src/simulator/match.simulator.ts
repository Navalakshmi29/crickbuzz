import {
  BALLS_PER_OVER,
  MAX_WICKETS_PER_INNINGS,
  type BallEvent,
  type InningsState,
  type MatchSummary,
  type PlayerBattingStats,
  type PlayerBowlingStats,
} from '@crickpulse/shared';
import { generateBallOutcome } from './ballOutcome.engine.js';
import { buildBallCommentary } from './commentary.generator.js';
import {
  ballsToOvers,
  calculateEconomy,
  calculateRequiredRunRate,
  calculateRunRate,
  calculateStrikeRate,
  formatOverLabel,
} from '../utils/cricketMath.js';

export interface SimulationStepResult {
  updatedMatch: MatchSummary;
  ballEvent: Omit<BallEvent, 'id'>;
  overCompleted: boolean;
  completedOverNumber?: number;
  completedOverRuns?: number;
  matchCompleted: boolean;
}

function getOrPickStriker(innings: InningsState): PlayerBattingStats {
  const existing = innings.batters.find((b) => !b.isOut && b.isOnStrike);
  if (existing) return existing;
  const active = innings.batters.find((b) => !b.isOut) ?? innings.batters[0];
  active.isOnStrike = true;
  return active;
}

function getOrPickBowler(innings: InningsState): PlayerBowlingStats {
  const active = innings.bowlers.find((b) => b.isActiveBowler);
  if (active) return active;
  innings.bowlers[0].isActiveBowler = true;
  return innings.bowlers[0];
}

function swapStrike(innings: InningsState): void {
  const notOut = innings.batters.filter((b) => !b.isOut);
  if (notOut.length < 2) return;
  const firstOnStrike = notOut[0].isOnStrike;
  notOut[0].isOnStrike = !firstOnStrike;
  notOut[1].isOnStrike = firstOnStrike;
}

function rotateBowler(innings: InningsState): void {
  const currentIdx = innings.bowlers.findIndex((b) => b.isActiveBowler);
  innings.bowlers.forEach((b) => {
    b.isActiveBowler = false;
  });
  const nextIdx = (currentIdx + 1) % innings.bowlers.length;
  innings.bowlers[nextIdx].isActiveBowler = true;
}

function ensureSecondInnings(match: MatchSummary, firstInningsRuns: number): void {
  if (match.innings.length >= 2) return;
  const battingCode = match.innings[0].bowlingTeamCode;
  const bowlingCode = match.innings[0].battingTeamCode;
  match.innings.push({
    inningsNumber: 2,
    battingTeamCode: battingCode,
    bowlingTeamCode: bowlingCode,
    runs: 0,
    wickets: 0,
    overs: 0,
    ballsBowled: 0,
    extras: 0,
    runRate: 0,
    target: firstInningsRuns + 1,
    requiredRunRate: calculateRequiredRunRate(firstInningsRuns + 1, 0, 0, match.maxOvers),
    batters: [
      {
        playerId: `${battingCode.toLowerCase()}-b1`,
        name: `${battingCode} Opener 1`,
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: 0,
        isOut: false,
        isOnStrike: true,
      },
      {
        playerId: `${battingCode.toLowerCase()}-b2`,
        name: `${battingCode} Opener 2`,
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: 0,
        isOut: false,
        isOnStrike: false,
      },
    ],
    bowlers: [
      {
        playerId: `${bowlingCode.toLowerCase()}-bw1`,
        name: `${bowlingCode} Pace Spearhead`,
        overs: 0,
        ballsBowled: 0,
        maidens: 0,
        runsConceded: 0,
        wickets: 0,
        economy: 0,
        isActiveBowler: true,
      },
      {
        playerId: `${bowlingCode.toLowerCase()}-bw2`,
        name: `${bowlingCode} Strike Spinner`,
        overs: 0,
        ballsBowled: 0,
        maidens: 0,
        runsConceded: 0,
        wickets: 0,
        economy: 0,
        isActiveBowler: false,
      },
    ],
    recentBalls: [],
  });
}

function parseBallRuns(token: string): number {
  if (token === 'W') return 0;
  if (token === 'Wd' || token === 'Nb') return 1;
  const numeric = Number(token);
  return Number.isFinite(numeric) ? numeric : 0;
}

export function simulateNextDelivery(match: MatchSummary): SimulationStepResult | null {
  if (match.status === 'completed' || match.status === 'upcoming') {
    return null;
  }

  const next = structuredClone(match);
  if (next.status === 'innings_break') {
    next.status = 'live';
    next.currentInnings = 2;
    ensureSecondInnings(next, next.innings[0].runs);
  }

  const innings = next.innings[next.currentInnings - 1];
  if (!innings) return null;

  const isDeathOvers = innings.overs >= Math.max(1, next.maxOvers - 4);
  const outcome = generateBallOutcome(Math.random, isDeathOvers);
  const striker = getOrPickStriker(innings);
  const bowler = getOrPickBowler(innings);

  const completedOversBeforeBall = Math.floor(innings.ballsBowled / BALLS_PER_OVER);
  const ballInOver = (innings.ballsBowled % BALLS_PER_OVER) + (outcome.isLegalDelivery ? 1 : 0);
  const overLabel = formatOverLabel(completedOversBeforeBall, ballInOver);

  // Update team totals
  innings.runs += outcome.totalRuns;
  innings.extras += outcome.extraRuns;
  bowler.runsConceded += outcome.totalRuns;

  if (outcome.isLegalDelivery) {
    innings.ballsBowled += 1;
    striker.balls += 1;
    bowler.ballsBowled += 1;
  }

  striker.runs += outcome.runsOffBat;
  if (outcome.isBoundaryFour) striker.fours += 1;
  if (outcome.isBoundarySix) striker.sixes += 1;
  striker.strikeRate = calculateStrikeRate(striker.runs, striker.balls);

  if (outcome.isWicket) {
    innings.wickets += 1;
    bowler.wickets += 1;
    striker.isOut = true;
    striker.isOnStrike = false;
    striker.dismissalText = `${outcome.wicketType ?? 'out'} b ${bowler.name}`;

    if (innings.wickets < MAX_WICKETS_PER_INNINGS) {
      const nextBatterNumber = innings.batters.length + 1;
      innings.batters.push({
        playerId: `${innings.battingTeamCode.toLowerCase()}-b${nextBatterNumber}`,
        name: `${innings.battingTeamCode} Batter ${nextBatterNumber}`,
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: 0,
        isOut: false,
        isOnStrike: true,
      });
    }
  } else if (outcome.runsOffBat % 2 === 1) {
    swapStrike(innings);
  }

  innings.overs = ballsToOvers(innings.ballsBowled);
  innings.runRate = calculateRunRate(innings.runs, innings.ballsBowled);
  bowler.overs = ballsToOvers(bowler.ballsBowled);
  bowler.economy = calculateEconomy(bowler.runsConceded, bowler.ballsBowled);

  innings.recentBalls.push(outcome.shortLabel);
  if (innings.recentBalls.length > 18) {
    innings.recentBalls = innings.recentBalls.slice(-18);
  }

  const overCompleted = outcome.isLegalDelivery && innings.ballsBowled % BALLS_PER_OVER === 0;
  let completedOverNumber: number | undefined;
  let completedOverRuns: number | undefined;
  if (overCompleted) {
    completedOverNumber = innings.ballsBowled / BALLS_PER_OVER;
    const recentSix = innings.recentBalls.slice(-BALLS_PER_OVER);
    completedOverRuns = recentSix.reduce((acc, token) => acc + parseBallRuns(token), 0);
    swapStrike(innings);
    rotateBowler(innings);
  }

  let matchCompleted = false;
  const maxBalls = next.maxOvers * BALLS_PER_OVER;
  const inningsOver = innings.wickets >= MAX_WICKETS_PER_INNINGS || innings.ballsBowled >= maxBalls;

  if (next.currentInnings === 1) {
    if (inningsOver) {
      ensureSecondInnings(next, innings.runs);
      next.status = 'innings_break';
      next.statusNote = `Innings break — ${next.innings[1].battingTeamCode} need ${innings.runs + 1} runs to win`;
    } else {
      next.statusNote = `${innings.battingTeamCode} batting strongly at CRR ${innings.runRate}`;
    }
  } else {
    const target = innings.target ?? next.innings[0].runs + 1;
    innings.requiredRunRate = calculateRequiredRunRate(
      target,
      innings.runs,
      innings.ballsBowled,
      next.maxOvers,
    );

    if (innings.runs >= target) {
      next.status = 'completed';
      next.statusNote = `${innings.battingTeamCode} won by ${MAX_WICKETS_PER_INNINGS - innings.wickets} wickets`;
      matchCompleted = true;
    } else if (inningsOver) {
      next.status = 'completed';
      const diff = target - 1 - innings.runs;
      next.statusNote =
        diff === 0
          ? 'Match tied!'
          : `${innings.bowlingTeamCode} won by ${diff} ${diff === 1 ? 'run' : 'runs'}`;
      matchCompleted = true;
    } else {
      const runsNeeded = target - innings.runs;
      const ballsLeft = maxBalls - innings.ballsBowled;
      next.statusNote = `${innings.battingTeamCode} need ${runsNeeded} runs from ${ballsLeft} balls`;
    }
  }

  next.updatedAt = new Date().toISOString();

  const ballEvent: Omit<BallEvent, 'id'> = {
    matchId: next.id,
    inningsNumber: next.currentInnings,
    overNumber: completedOversBeforeBall,
    ballNumber: ballInOver,
    overLabel,
    batterName: striker.name,
    bowlerName: bowler.name,
    runsOffBat: outcome.runsOffBat,
    extraRuns: outcome.extraRuns,
    totalRuns: outcome.totalRuns,
    extraType: outcome.extraType,
    isBoundaryFour: outcome.isBoundaryFour,
    isBoundarySix: outcome.isBoundarySix,
    isWicket: outcome.isWicket,
    wicketType: outcome.wicketType,
    commentaryText: buildBallCommentary(striker.name, bowler.name, outcome),
    timestamp: new Date().toISOString(),
  };

  return {
    updatedMatch: next,
    ballEvent,
    overCompleted,
    completedOverNumber,
    completedOverRuns,
    matchCompleted,
  };
}
