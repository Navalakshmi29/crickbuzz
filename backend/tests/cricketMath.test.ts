import { describe, expect, it } from 'vitest';
import {
  ballsToOvers,
  calculateAccuracyPercent,
  calculateEconomy,
  calculateRequiredRunRate,
  calculateRunRate,
  calculateStrikeRate,
  formatOverLabel,
} from '../src/utils/cricketMath.js';

describe('cricketMath utilities', () => {
  it('converts total legal balls to overs notation', () => {
    expect(ballsToOvers(0)).toBe(0);
    expect(ballsToOvers(6)).toBe(1);
    expect(ballsToOvers(14)).toBe(2.2);
    expect(ballsToOvers(119)).toBe(19.5);
  });

  it('calculates run rate safely including zero balls', () => {
    expect(calculateRunRate(50, 0)).toBe(0);
    expect(calculateRunRate(36, 24)).toBe(9);
    expect(calculateRunRate(145, 96)).toBe(9.06);
  });

  it('calculates required run rate accurately', () => {
    expect(calculateRequiredRunRate(187, 145, 96, 20)).toBe(10.5);
    expect(calculateRequiredRunRate(150, 150, 96, 20)).toBe(0);
    expect(calculateRequiredRunRate(187, 145, 120, 20)).toBe(0);
  });

  it('calculates strike rate, economy, over labels, and prediction accuracy', () => {
    expect(calculateStrikeRate(64, 34)).toBe(188.24);
    expect(calculateStrikeRate(0, 0)).toBe(0);
    expect(calculateEconomy(28, 24)).toBe(7);
    expect(formatOverLabel(16, 3)).toBe('16.3');
    expect(calculateAccuracyPercent(3, 4)).toBe(75);
    expect(calculateAccuracyPercent(0, 0)).toBe(0);
  });
});
