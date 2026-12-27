import { describe, expect, it } from 'vitest';
import {
  formatRate,
  formatScore,
  getBallBadgeTone,
  humanizePredictionSelection,
} from '../src/utils/formatters.ts';

describe('frontend formatters', () => {
  it('formats innings score and fallback label', () => {
    expect(formatScore(undefined)).toBe('Yet to bat');
    expect(
      formatScore({
        inningsNumber: 1,
        battingTeamCode: 'IND',
        bowlingTeamCode: 'AUS',
        runs: 145,
        wickets: 4,
        overs: 16,
        ballsBowled: 96,
        extras: 6,
        runRate: 9.06,
        batters: [],
        bowlers: [],
        recentBalls: [],
      }),
    ).toBe('145/4 (16)');
  });

  it('formats run rate and ball badge colors', () => {
    expect(formatRate(9.1)).toBe('9.10');
    expect(formatRate(undefined)).toBe('0.00');
    expect(getBallBadgeTone('W')).toContain('bg-red-600');
    expect(getBallBadgeTone('6')).toContain('bg-emerald-600');
    expect(getBallBadgeTone('4')).toContain('bg-sky-600');
  });

  it('humanizes prediction selection tokens', () => {
    expect(humanizePredictionSelection('wicket')).toBe('Wicket (W)');
    expect(humanizePredictionSelection('11_to_15')).toBe('11–15 Runs');
    expect(humanizePredictionSelection('IND')).toBe('IND');
  });
});
