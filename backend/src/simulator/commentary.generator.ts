import type { SimulatedBallOutcome } from '../types/simulator.types.js';

export function buildBallCommentary(
  batterName: string,
  bowlerName: string,
  outcome: SimulatedBallOutcome,
): string {
  if (outcome.isWicket) {
    switch (outcome.wicketType) {
      case 'bowled':
        return `OUT! ${bowlerName} castles ${batterName}! Timber rattled at the stumps.`;
      case 'caught':
        return `OUT! ${batterName} skies it and the fielder settles calmly underneath off ${bowlerName}.`;
      case 'lbw':
        return `OUT! Trapped right in front! Umpire raises the finger against ${batterName} off ${bowlerName}.`;
      case 'stumped':
        return `OUT! ${batterName} beaten in flight by ${bowlerName} and the keeper whips off the bails.`;
      default:
        return `OUT! Big mix-up in the middle and ${batterName} is short of the crease!`;
    }
  }

  if (outcome.extraType === 'wide') {
    return `${bowlerName} drifts down leg — called a WIDE by the umpire.`;
  }
  if (outcome.extraType === 'no_ball') {
    return `${bowlerName} oversteps the popping crease! NO BALL signaled.`;
  }
  if (outcome.isBoundarySix) {
    return `SIX! ${batterName} launches ${bowlerName} high over deep mid-wicket into the stands!`;
  }
  if (outcome.isBoundaryFour) {
    return `FOUR! Crisp timing from ${batterName}, threaded cleanly through the covers off ${bowlerName}.`;
  }
  if (outcome.runsOffBat === 0) {
    return `Dot ball. ${bowlerName} hits a tight length and ${batterName} defends solidly.`;
  }
  if (outcome.runsOffBat === 1) {
    return `${batterName} tucks ${bowlerName} into the gap and rotates the strike for a single.`;
  }
  if (outcome.runsOffBat === 2) {
    return `Well placed by ${batterName} off ${bowlerName}; they push hard and come back for two.`;
  }
  return `Driven deep into the outfield by ${batterName} off ${bowlerName} — they sprint three!`;
}
