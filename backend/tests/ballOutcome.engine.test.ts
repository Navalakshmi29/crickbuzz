import { describe, expect, it } from 'vitest';
import { generateBallOutcome } from '../src/simulator/ballOutcome.engine.js';

describe('ballOutcome engine', () => {
  it('returns deterministic dot ball on low roll', () => {
    const outcome = generateBallOutcome(() => 0.1);
    expect(outcome.runsOffBat).toBe(0);
    expect(outcome.isLegalDelivery).toBe(true);
    expect(outcome.shortLabel).toBe('0');
  });

  it('returns boundary four and six on corresponding rolls', () => {
    const four = generateBallOutcome(() => 0.8);
    expect(four.isBoundaryFour).toBe(true);
    expect(four.totalRuns).toBe(4);
    expect(four.shortLabel).toBe('4');

    const six = generateBallOutcome(() => 0.89);
    expect(six.isBoundarySix).toBe(true);
    expect(six.totalRuns).toBe(6);
    expect(six.shortLabel).toBe('6');
  });

  it('returns extras as illegal deliveries with 1 extra run', () => {
    const wide = generateBallOutcome(() => 0.94);
    expect(wide.isLegalDelivery).toBe(false);
    expect(wide.extraRuns).toBe(1);
    expect(wide.extraType === 'wide' || wide.extraType === 'no_ball').toBe(true);
  });

  it('returns a wicket on highest roll range', () => {
    const wicket = generateBallOutcome(() => 0.99);
    expect(wicket.isWicket).toBe(true);
    expect(wicket.shortLabel).toBe('W');
    expect(wicket.wicketType).toBeDefined();
  });
});
