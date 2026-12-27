export const BALLS_PER_OVER = 6;
export const MAX_WICKETS_PER_INNINGS = 10;

export const FORMAT_MAX_OVERS = {
  T20: 20,
  ODI: 50,
  TEST: 90,
} as const;

export const PREDICTION_OPTIONS = {
  next_ball: ['dot', '1', '2', '3', '4', '6', 'wicket', 'extra'] as const,
  over_runs: ['under_6', '6_to_10', '11_to_15', '16_plus'] as const,
} as const;

export const PREDICTION_MULTIPLIERS = {
  next_ball: {
    dot: 2,
    '1': 2,
    '2': 3,
    '3': 5,
    '4': 4,
    '6': 6,
    wicket: 6,
    extra: 4,
  },
  over_runs: {
    under_6: 2.5,
    '6_to_10': 2,
    '11_to_15': 3,
    '16_plus': 5,
  },
  match_winner: 2,
} as const;

export const STARTING_USER_POINTS = 1000;
export const MAX_CHAT_MESSAGE_LENGTH = 400;
export const MAX_ASSISTANT_QUESTION_LENGTH = 500;
