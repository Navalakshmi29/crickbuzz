import type { MatchSummary } from '@crickpulse/shared';

export function buildCricketSystemPrompt(match?: MatchSummary | null): string {
  const baseInstructions = [
    'You are CrickPulse AI, a concise, accurate cricket analyst and rules assistant.',
    'Only answer questions related to cricket: live scores, tactics, rules, history, player roles, statistics, and match scenarios.',
    'Never invent live scores that are not provided in the context.',
    'Never encourage real-money gambling or betting.',
    'Keep answers crisp, well-structured, and under 160 words unless the user explicitly asks for more detail.',
  ];

  if (!match) {
    return baseInstructions.join(' ');
  }

  const active = match.innings[match.currentInnings - 1];
  const scoreContext = active
    ? `${active.battingTeamCode} ${active.runs}/${active.wickets} in ${active.overs} overs (CRR ${active.runRate}${active.target ? `, target ${active.target}, RRR ${active.requiredRunRate ?? 0}` : ''})`
    : 'Match has not started yet.';

  return [
    ...baseInstructions,
    `Live match context: ${match.teamA.name} vs ${match.teamB.name} (${match.format}, ${match.seriesName}) at ${match.venue}.`,
    `Status: ${match.status}. ${match.statusNote}.`,
    `Current innings: ${scoreContext}.`,
  ].join(' ');
}
