import { BALLS_PER_OVER } from '@crickpulse/shared';

/** Converts total legal deliveries into cricket overs notation (e.g. 14 balls -> 2.2). */
export function ballsToOvers(totalBalls: number): number {
  const completedOvers = Math.floor(totalBalls / BALLS_PER_OVER);
  const remainingBalls = totalBalls % BALLS_PER_OVER;
  return Number(`${completedOvers}.${remainingBalls}`);
}

export function calculateRunRate(runs: number, totalBalls: number): number {
  if (totalBalls <= 0) {
    return 0;
  }
  return Number(((runs * BALLS_PER_OVER) / totalBalls).toFixed(2));
}

export function calculateRequiredRunRate(
  target: number,
  currentRuns: number,
  totalBallsBowled: number,
  maxOvers: number,
): number {
  const runsNeeded = target - currentRuns;
  if (runsNeeded <= 0) {
    return 0;
  }
  const ballsRemaining = maxOvers * BALLS_PER_OVER - totalBallsBowled;
  if (ballsRemaining <= 0) {
    return 0;
  }
  return Number(((runsNeeded * BALLS_PER_OVER) / ballsRemaining).toFixed(2));
}

export function calculateStrikeRate(runs: number, balls: number): number {
  if (balls <= 0) {
    return 0;
  }
  return Number(((runs / balls) * 100).toFixed(2));
}

export function calculateEconomy(runsConceded: number, ballsBowled: number): number {
  if (ballsBowled <= 0) {
    return 0;
  }
  return Number(((runsConceded * BALLS_PER_OVER) / ballsBowled).toFixed(2));
}

export function formatOverLabel(completedOversBeforeBall: number, ballInOver: number): string {
  return `${completedOversBeforeBall}.${ballInOver}`;
}

export function calculateAccuracyPercent(correct: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Number(((correct / total) * 100).toFixed(1));
}
