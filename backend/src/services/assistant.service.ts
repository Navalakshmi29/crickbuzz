import type { AssistantAskResponse, MatchSummary } from '@crickpulse/shared';
import { matchRepository } from '../repositories/match.repository.js';
import { AssistantLogModel } from '../models/AssistantLog.model.js';
import { isMongoConnected } from '../config/database.js';
import { checkPromptGuardrails, sanitizeAssistantOutput } from '../ai/prompt.guardrails.js';
import { buildCricketSystemPrompt } from '../ai/cricketAssistant.prompt.js';
import { generateGeminiReply } from '../ai/gemini.client.js';

const DEFAULT_SUGGESTIONS = [
  'Summarize the current chase equation',
  'What is the best death-overs bowling plan here?',
  'Explain how DRS umpire call works',
];

function buildLocalFallbackAnswer(question: string, match: MatchSummary | null): string {
  const lower = question.toLowerCase();

  if (lower.includes('drs') || lower.includes('lbw')) {
    return 'In DRS LBW reviews, ball-tracking evaluates pitching, impact, and wickets. If any projected margin sits in the "Umpire\'s Call" zone (clipping less than half the ball on the stumps), the on-field decision stands and the team retains its review.';
  }

  if (lower.includes('powerplay')) {
    return 'In T20 cricket, overs 1–6 form the mandatory Powerplay with a maximum of 2 fielders outside the 30-yard circle. Batting teams usually target 50+ runs while bowlers look to take early wickets with swing and hard lengths.';
  }

  if (match && match.innings.length > 0) {
    const active = match.innings[match.currentInnings - 1];
    const topBatter = active.batters.find((b) => !b.isOut) ?? active.batters[0];
    const activeBowler = active.bowlers.find((b) => b.isActiveBowler) ?? active.bowlers[0];

    const chaseLine = active.target
      ? ` They are chasing ${active.target} with a required run rate of ${active.requiredRunRate ?? 0}.`
      : ` Current run rate is ${active.runRate}.`;

    return `Live update for ${match.teamA.code} vs ${match.teamB.code}: ${active.battingTeamCode} are ${active.runs}/${active.wickets} after ${active.overs} overs.${chaseLine} ${topBatter?.name ?? 'The striker'} is on ${topBatter?.runs ?? 0} (${topBatter?.balls ?? 0}) facing ${activeBowler?.name ?? 'the attack'}. (Configure GEMINI_API_KEY in backend/.env for deeper live Gemini analysis.)`;
  }

  return 'CrickPulse AI is running in local cricket mode because GEMINI_API_KEY is not configured. Ask about the live match scorecard, powerplay tactics, required run rate, or cricket rules like LBW and DRS!';
}

export const assistantService = {
  async ask(input: {
    question: string;
    matchId?: string;
    userId?: string;
  }): Promise<AssistantAskResponse> {
    const guardrail = checkPromptGuardrails(input.question);
    const now = new Date().toISOString();

    if (!guardrail.allowed) {
      const answer = guardrail.reason ?? 'Please ask a cricket-related question.';
      await recordLog(input.userId, input.matchId, input.question, answer, 'guardrail');
      return {
        answer,
        source: 'guardrail',
        matchId: input.matchId,
        suggestions: DEFAULT_SUGGESTIONS,
        createdAt: now,
      };
    }

    const match = input.matchId ? await matchRepository.findById(input.matchId) : null;
    const systemPrompt = buildCricketSystemPrompt(match);
    const geminiReply = await generateGeminiReply(systemPrompt, guardrail.sanitizedQuestion);

    const source: AssistantAskResponse['source'] = geminiReply ? 'gemini' : 'fallback';
    const answer = sanitizeAssistantOutput(
      geminiReply ?? buildLocalFallbackAnswer(guardrail.sanitizedQuestion, match),
    );

    await recordLog(input.userId, input.matchId, guardrail.sanitizedQuestion, answer, source);

    return {
      answer,
      source,
      matchId: input.matchId,
      suggestions: match
        ? [
            `Who has the edge in ${match.teamA.code} vs ${match.teamB.code}?`,
            'What bowling change should the captain make next?',
            'Explain the required run rate pressure',
          ]
        : DEFAULT_SUGGESTIONS,
      createdAt: now,
    };
  },
};

async function recordLog(
  userId: string | undefined,
  matchId: string | undefined,
  question: string,
  answer: string,
  source: 'gemini' | 'fallback' | 'guardrail',
): Promise<void> {
  if (!isMongoConnected()) {
    return;
  }
  await AssistantLogModel.create({ userId, matchId, question, answer, source });
}
