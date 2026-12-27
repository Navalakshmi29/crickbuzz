import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MatchSummary } from '@crickpulse/shared';
import { MatchCard } from '../src/components/scoreboard/MatchCard.tsx';

const sampleMatch: MatchSummary = {
  id: 'm1',
  slug: 'ind-vs-aus',
  seriesName: 'T20 Series · 3rd Match',
  venue: 'Wankhede Stadium, Mumbai',
  format: 'T20',
  maxOvers: 20,
  status: 'live',
  teamA: { code: 'IND', name: 'India', shortName: 'IND', color: '#1d4ed8' },
  teamB: { code: 'AUS', name: 'Australia', shortName: 'AUS', color: '#ca8a04' },
  tossSummary: 'India won the toss',
  statusNote: 'IND need 42 runs from 24 balls',
  currentInnings: 2,
  innings: [
    {
      inningsNumber: 1,
      battingTeamCode: 'AUS',
      bowlingTeamCode: 'IND',
      runs: 186,
      wickets: 6,
      overs: 20,
      ballsBowled: 120,
      extras: 9,
      runRate: 9.3,
      batters: [],
      bowlers: [],
      recentBalls: [],
    },
    {
      inningsNumber: 2,
      battingTeamCode: 'IND',
      bowlingTeamCode: 'AUS',
      runs: 145,
      wickets: 4,
      overs: 16,
      ballsBowled: 96,
      extras: 6,
      runRate: 9.06,
      target: 187,
      requiredRunRate: 10.5,
      batters: [],
      bowlers: [],
      recentBalls: [],
    },
  ],
  startTime: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('MatchCard component', () => {
  it('renders team names, scores, live badge, and status note', () => {
    render(
      <MemoryRouter>
        <MatchCard match={sampleMatch} />
      </MemoryRouter>,
    );

    expect(screen.getByText('India')).toBeInTheDocument();
    expect(screen.getByText('Australia')).toBeInTheDocument();
    expect(screen.getByText('145/4 (16)')).toBeInTheDocument();
    expect(screen.getByText('186/6 (20)')).toBeInTheDocument();
    expect(screen.getByText('live')).toBeInTheDocument();
    expect(screen.getByText('IND need 42 runs from 24 balls')).toBeInTheDocument();
  });
});
