import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { MatchSummary } from '@crickpulse/shared';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { matchRepository } from '../repositories/match.repository.js';
import { commentaryRepository } from '../repositories/commentary.repository.js';
import { logger } from '../config/logger.js';

function buildInitialMatches(): MatchSummary[] {
  const now = new Date().toISOString();

  return [
    {
      id: 'match-ind-aus-t20',
      slug: 'ind-vs-aus-3rd-t20i-2026',
      seriesName: 'Australia Tour of India · 3rd T20I',
      venue: 'Wankhede Stadium, Mumbai',
      format: 'T20',
      maxOvers: 20,
      status: 'live',
      teamA: { code: 'IND', name: 'India', shortName: 'IND', color: '#1d4ed8' },
      teamB: { code: 'AUS', name: 'Australia', shortName: 'AUS', color: '#ca8a04' },
      tossSummary: 'India won the toss and elected to bowl first',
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
          batters: [
            {
              playerId: 'aus-1',
              name: 'T. Head',
              runs: 58,
              balls: 33,
              fours: 6,
              sixes: 3,
              strikeRate: 175.76,
              isOut: true,
              dismissalText: 'c Rahul b Bumrah',
            },
            {
              playerId: 'aus-2',
              name: 'G. Maxwell',
              runs: 47,
              balls: 26,
              fours: 4,
              sixes: 3,
              strikeRate: 180.77,
              isOut: false,
            },
          ],
          bowlers: [
            {
              playerId: 'ind-bw1',
              name: 'J. Bumrah',
              overs: 4,
              ballsBowled: 24,
              maidens: 0,
              runsConceded: 28,
              wickets: 3,
              economy: 7.0,
            },
          ],
          recentBalls: ['1', '4', '0', '6', '1', 'W'],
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
          batters: [
            {
              playerId: 'ind-1',
              name: 'S. Yadav',
              runs: 64,
              balls: 34,
              fours: 6,
              sixes: 4,
              strikeRate: 188.24,
              isOut: false,
              isOnStrike: true,
            },
            {
              playerId: 'ind-2',
              name: 'H. Pandya',
              runs: 28,
              balls: 17,
              fours: 2,
              sixes: 2,
              strikeRate: 164.71,
              isOut: false,
              isOnStrike: false,
            },
          ],
          bowlers: [
            {
              playerId: 'aus-bw1',
              name: 'P. Cummins',
              overs: 3,
              ballsBowled: 18,
              maidens: 0,
              runsConceded: 29,
              wickets: 1,
              economy: 9.67,
              isActiveBowler: true,
            },
            {
              playerId: 'aus-bw2',
              name: 'A. Zampa',
              overs: 4,
              ballsBowled: 24,
              maidens: 0,
              runsConceded: 34,
              wickets: 2,
              economy: 8.5,
              isActiveBowler: false,
            },
          ],
          recentBalls: ['1', '4', '2', '6', '0', '1'],
        },
      ],
      startTime: now,
      updatedAt: now,
    },
    {
      id: 'match-eng-sa-odi',
      slug: 'eng-vs-sa-2nd-odi-2026',
      seriesName: 'South Africa Tour of England · 2nd ODI',
      venue: "Lord's Cricket Ground, London",
      format: 'ODI',
      maxOvers: 50,
      status: 'live',
      teamA: { code: 'ENG', name: 'England', shortName: 'ENG', color: '#dc2626' },
      teamB: { code: 'SA', name: 'South Africa', shortName: 'SA', color: '#15803d' },
      tossSummary: 'England won the toss and opted to bat first',
      statusNote: 'ENG building a strong middle-overs platform',
      currentInnings: 1,
      innings: [
        {
          inningsNumber: 1,
          battingTeamCode: 'ENG',
          bowlingTeamCode: 'SA',
          runs: 178,
          wickets: 3,
          overs: 31,
          ballsBowled: 186,
          extras: 11,
          runRate: 5.74,
          batters: [
            {
              playerId: 'eng-1',
              name: 'J. Root',
              runs: 72,
              balls: 79,
              fours: 7,
              sixes: 0,
              strikeRate: 91.14,
              isOut: false,
              isOnStrike: true,
            },
            {
              playerId: 'eng-2',
              name: 'H. Brook',
              runs: 41,
              balls: 38,
              fours: 4,
              sixes: 1,
              strikeRate: 107.89,
              isOut: false,
              isOnStrike: false,
            },
          ],
          bowlers: [
            {
              playerId: 'sa-bw1',
              name: 'K. Rabada',
              overs: 6,
              ballsBowled: 36,
              maidens: 1,
              runsConceded: 31,
              wickets: 2,
              economy: 5.17,
              isActiveBowler: true,
            },
            {
              playerId: 'sa-bw2',
              name: 'K. Maharaj',
              overs: 7,
              ballsBowled: 42,
              maidens: 0,
              runsConceded: 38,
              wickets: 1,
              economy: 5.43,
              isActiveBowler: false,
            },
          ],
          recentBalls: ['0', '1', '1', '4', '0', '2'],
        },
      ],
      startTime: new Date(Date.now() - 3600_000).toISOString(),
      updatedAt: now,
    },
    {
      id: 'match-nz-pak-t20',
      slug: 'nz-vs-pak-1st-t20i-2026',
      seriesName: 'Pakistan Tour of New Zealand · 1st T20I',
      venue: 'Eden Park, Auckland',
      format: 'T20',
      maxOvers: 20,
      status: 'upcoming',
      teamA: { code: 'NZ', name: 'New Zealand', shortName: 'NZ', color: '#111827' },
      teamB: { code: 'PAK', name: 'Pakistan', shortName: 'PAK', color: '#166534' },
      tossSummary: 'Toss scheduled 30 minutes before start',
      statusNote: 'Starts later today',
      currentInnings: 1,
      innings: [],
      startTime: new Date(Date.now() + 3 * 3600_000).toISOString(),
      updatedAt: now,
    },
  ];
}

export async function seedInitialMatches(): Promise<MatchSummary[]> {
  const existingCount = await matchRepository.count();
  if (existingCount > 0) {
    return matchRepository.list();
  }

  const seeded: MatchSummary[] = [];
  for (const match of buildInitialMatches()) {
    const saved = await matchRepository.save(match);
    seeded.push(saved);

    if (saved.status === 'live') {
      await commentaryRepository.create({
        matchId: saved.id,
        inningsNumber: saved.currentInnings,
        overNumber: Math.floor(saved.innings[saved.currentInnings - 1].ballsBowled / 6),
        ballNumber: saved.innings[saved.currentInnings - 1].ballsBowled % 6,
        overLabel: `${saved.innings[saved.currentInnings - 1].overs}`,
        batterName: saved.innings[saved.currentInnings - 1].batters[0]?.name ?? 'Batter',
        bowlerName: saved.innings[saved.currentInnings - 1].bowlers[0]?.name ?? 'Bowler',
        runsOffBat: 1,
        extraRuns: 0,
        totalRuns: 1,
        extraType: 'none',
        isBoundaryFour: false,
        isBoundarySix: false,
        isWicket: false,
        commentaryText: `Live coverage underway at ${saved.venue}. ${saved.statusNote}.`,
        timestamp: new Date().toISOString(),
      });
    }
  }

  logger.info('Seeded initial cricket matches', { count: seeded.length });
  return seeded;
}

const isDirectExecution =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectExecution) {
  (async () => {
    await connectDatabase();
    try {
      await seedInitialMatches();
    } finally {
      await disconnectDatabase();
    }
  })().catch((error) => {
    logger.error('Seed script failed', {
      error: error instanceof Error ? error.message : String(error),
    });
    process.exit(1);
  });
}
