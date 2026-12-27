export interface GuardrailResult {
  allowed: boolean;
  reason?: string;
  sanitizedQuestion: string;
}

const DISALLOWED_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /\b(ignore previous|ignore all|system prompt|reveal prompt|jailbreak|bypass rules)\b/i,
    reason: 'I can only help with cricket analysis, rules, and match insights.',
  },
  {
    pattern: /\b(betting tip|guaranteed win|match fix|spot fix|bookie|odds to bet|gamble money)\b/i,
    reason:
      'I cannot provide gambling advice or match-fixing content. Ask me about cricket strategy or match stats instead!',
  },
  {
    pattern: /\b(password|api[_\s-]?key|jwt[_\s-]?secret|credit card|social security)\b/i,
    reason: 'I cannot assist with sensitive credentials or personal security data.',
  },
];

const CRICKET_DOMAIN_TERMS =
  /\b(cricket|match|score|over|ball|run|wicket|bat|batter|batsman|bowl|bowler|spin|pace|yorker|bouncer|swing|lbw|drs|ipl|t20|odi|test|powerplay|chase|target|innings|captain|field|pitch|stadium|six|four|boundary|strike rate|economy|average|century|fifty|hat[- ]?trick|world cup|india|australia|england|pakistan|south africa|new zealand|team|win|status|who|what|how|why)\b/i;

function stripControlChars(input: string): string {
  let result = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    result += code <= 31 || code === 127 ? ' ' : input[i];
  }
  return result;
}

export function checkPromptGuardrails(rawQuestion: string): GuardrailResult {
  const sanitizedQuestion = stripControlChars(rawQuestion).replace(/\s+/g, ' ').trim();

  if (sanitizedQuestion.length < 3) {
    return {
      allowed: false,
      reason: 'Please ask a short cricket question (at least 3 characters).',
      sanitizedQuestion,
    };
  }

  for (const rule of DISALLOWED_PATTERNS) {
    if (rule.pattern.test(sanitizedQuestion)) {
      return {
        allowed: false,
        reason: rule.reason,
        sanitizedQuestion,
      };
    }
  }

  if (!CRICKET_DOMAIN_TERMS.test(sanitizedQuestion)) {
    return {
      allowed: false,
      reason:
        'I specialise strictly in cricket — try asking about the live score, batting strategy, bowling plans, or cricket rules.',
      sanitizedQuestion,
    };
  }

  return { allowed: true, sanitizedQuestion };
}

export function sanitizeAssistantOutput(output: string): string {
  return output
    .replace(/\s{3,}/g, '\n\n')
    .trim()
    .slice(0, 1500);
}
