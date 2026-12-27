import {
  PREDICTION_MULTIPLIERS,
  PREDICTION_OPTIONS,
  type BallEvent,
  type CreatePredictionInput,
  type MatchSummary,
  type PredictionRecord,
} from '@crickpulse/shared';
import { AppError } from '../errors/AppError.js';
import { matchRepository } from '../repositories/match.repository.js';
import { predictionRepository } from '../repositories/prediction.repository.js';
import { userRepository } from '../repositories/user.repository.js';
import { cacheService } from './cache.service.js';

function classifyNextBall(ball: BallEvent): string {
  if (ball.isWicket) return 'wicket';
  if (ball.extraType !== 'none') return 'extra';
  if (ball.isBoundarySix) return '6';
  if (ball.isBoundaryFour) return '4';
  if (ball.runsOffBat === 0) return 'dot';
  return String(ball.runsOffBat);
}

function classifyOverRuns(runs: number): string {
  if (runs < 6) return 'under_6';
  if (runs <= 10) return '6_to_10';
  if (runs <= 15) return '11_to_15';
  return '16_plus';
}

function getMultiplier(type: PredictionRecord['type'], selection: string): number {
  if (type === 'next_ball') {
    return (
      PREDICTION_MULTIPLIERS.next_ball[
        selection as keyof typeof PREDICTION_MULTIPLIERS.next_ball
      ] ?? 2
    );
  }
  if (type === 'over_runs') {
    return (
      PREDICTION_MULTIPLIERS.over_runs[
        selection as keyof typeof PREDICTION_MULTIPLIERS.over_runs
      ] ?? 2
    );
  }
  return PREDICTION_MULTIPLIERS.match_winner;
}

export const predictionService = {
  async placePrediction(
    userId: string,
    username: string,
    input: CreatePredictionInput,
  ): Promise<PredictionRecord> {
    const match = await matchRepository.findById(input.matchId);
    if (!match) {
      throw AppError.notFound('Match not found');
    }
    if (match.status === 'completed') {
      throw AppError.badRequest('Predictions are closed for completed matches');
    }

    if (input.type === 'next_ball') {
      if (!PREDICTION_OPTIONS.next_ball.includes(input.selection as never)) {
        throw AppError.badRequest(
          `Invalid next_ball selection. Allowed: ${PREDICTION_OPTIONS.next_ball.join(', ')}`,
        );
      }
      if (match.status !== 'live') {
        throw AppError.badRequest('Next-ball predictions require a live match');
      }
    }

    if (input.type === 'over_runs') {
      if (!PREDICTION_OPTIONS.over_runs.includes(input.selection as never)) {
        throw AppError.badRequest(
          `Invalid over_runs selection. Allowed: ${PREDICTION_OPTIONS.over_runs.join(', ')}`,
        );
      }
    }

    if (input.type === 'match_winner') {
      const validCodes = [match.teamA.code, match.teamB.code];
      if (!validCodes.includes(input.selection)) {
        throw AppError.badRequest(`Selection must be one of: ${validCodes.join(', ')}`);
      }
    }

    const user = await userRepository.findById(userId);
    if (!user) {
      throw AppError.notFound('User not found');
    }
    if (user.points < input.stakePoints) {
      throw AppError.badRequest('Insufficient points for this prediction stake');
    }

    await userRepository.updateStats(userId, {
      pointsDelta: -input.stakePoints,
      predictionsTotalDelta: 1,
    });

    const currentInnings = match.innings[match.currentInnings - 1];
    const targetOver =
      input.type === 'over_runs'
        ? (input.targetOver ?? Math.floor((currentInnings?.ballsBowled ?? 0) / 6) + 1)
        : undefined;

    const record = await predictionRepository.create({
      matchId: input.matchId,
      userId,
      username,
      type: input.type,
      selection: input.selection,
      targetOver,
      stakePoints: input.stakePoints,
    });

    await cacheService.del('leaderboard:top');
    return record;
  },

  async listUserPredictions(userId: string): Promise<PredictionRecord[]> {
    return predictionRepository.listByUser(userId);
  },

  async resolveAfterBall(
    match: MatchSummary,
    ball: BallEvent,
    completedOver?: { overNumber: number; runs: number },
    matchCompleted?: boolean,
  ): Promise<PredictionRecord[]> {
    const resolved: PredictionRecord[] = [];
    const pending = await predictionRepository.listPendingByMatch(match.id);
    if (pending.length === 0) {
      return resolved;
    }

    const nextBallOutcome = classifyNextBall(ball);
    const overOutcome = completedOver ? classifyOverRuns(completedOver.runs) : undefined;
    const winningTeamCode = matchCompleted ? determineWinnerCode(match) : undefined;

    for (const prediction of pending) {
      let outcome: string | undefined;

      if (prediction.type === 'next_ball') {
        outcome = nextBallOutcome;
      } else if (
        prediction.type === 'over_runs' &&
        completedOver &&
        prediction.targetOver === completedOver.overNumber
      ) {
        outcome = overOutcome;
      } else if (prediction.type === 'match_winner' && winningTeamCode) {
        outcome = winningTeamCode;
      }

      if (!outcome) {
        continue;
      }

      const won = prediction.selection === outcome;
      const rewardPoints = won
        ? Math.round(prediction.stakePoints * getMultiplier(prediction.type, prediction.selection))
        : 0;

      const updated = await predictionRepository.resolve(prediction.id, {
        status: won ? 'won' : 'lost',
        rewardPoints,
        resolvedOutcome: outcome,
      });

      if (updated) {
        resolved.push(updated);
        await userRepository.updateStats(prediction.userId, {
          pointsDelta: rewardPoints,
          predictionsCorrectDelta: won ? 1 : 0,
          incrementStreak: won,
          resetStreak: !won,
        });
      }
    }

    if (resolved.length > 0) {
      await cacheService.del('leaderboard:top');
    }

    return resolved;
  },
};

function determineWinnerCode(match: MatchSummary): string | undefined {
  if (match.status !== 'completed' || match.innings.length < 2) {
    return undefined;
  }
  const first = match.innings[0];
  const second = match.innings[1];
  if (second.runs > first.runs) return second.battingTeamCode;
  if (first.runs > second.runs) return first.battingTeamCode;
  return 'TIE';
}
