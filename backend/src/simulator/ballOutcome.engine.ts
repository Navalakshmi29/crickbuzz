import type { WicketType } from '@crickpulse/shared';
import type { SimulatedBallOutcome } from '../types/simulator.types.js';

const WICKET_TYPES: WicketType[] = ['bowled', 'caught', 'lbw', 'run_out', 'stumped'];

/**
 * Generates a realistic cricket delivery outcome using weighted probabilities.
 * Accepts an optional deterministic RNG (0 <= n < 1) for unit testing.
 */
export function generateBallOutcome(
  rng: () => number = Math.random,
  isDeathOvers = false,
): SimulatedBallOutcome {
  const roll = rng();

  // Slightly higher boundary and wicket volatility during death overs
  if (roll < (isDeathOvers ? 0.24 : 0.34)) {
    return {
      runsOffBat: 0,
      extraRuns: 0,
      totalRuns: 0,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: false,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: '0',
    };
  }

  if (roll < (isDeathOvers ? 0.52 : 0.64)) {
    return {
      runsOffBat: 1,
      extraRuns: 0,
      totalRuns: 1,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: false,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: '1',
    };
  }

  if (roll < 0.74) {
    return {
      runsOffBat: 2,
      extraRuns: 0,
      totalRuns: 2,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: false,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: '2',
    };
  }

  if (roll < 0.76) {
    return {
      runsOffBat: 3,
      extraRuns: 0,
      totalRuns: 3,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: false,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: '3',
    };
  }

  if (roll < (isDeathOvers ? 0.87 : 0.86)) {
    return {
      runsOffBat: 4,
      extraRuns: 0,
      totalRuns: 4,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: true,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: '4',
    };
  }

  if (roll < (isDeathOvers ? 0.93 : 0.91)) {
    return {
      runsOffBat: 6,
      extraRuns: 0,
      totalRuns: 6,
      extraType: 'none',
      isLegalDelivery: true,
      isBoundaryFour: false,
      isBoundarySix: true,
      isWicket: false,
      shortLabel: '6',
    };
  }

  if (roll < 0.955) {
    const extraType = rng() < 0.7 ? 'wide' : 'no_ball';
    return {
      runsOffBat: 0,
      extraRuns: 1,
      totalRuns: 1,
      extraType,
      isLegalDelivery: false,
      isBoundaryFour: false,
      isBoundarySix: false,
      isWicket: false,
      shortLabel: extraType === 'wide' ? 'Wd' : 'Nb',
    };
  }

  const wicketIndex = Math.min(WICKET_TYPES.length - 1, Math.floor(rng() * WICKET_TYPES.length));
  const wicketType = WICKET_TYPES[wicketIndex];
  return {
    runsOffBat: 0,
    extraRuns: 0,
    totalRuns: 0,
    extraType: 'none',
    isLegalDelivery: true,
    isBoundaryFour: false,
    isBoundarySix: false,
    isWicket: true,
    wicketType,
    shortLabel: 'W',
  };
}
