import type { InningsState } from '@crickpulse/shared';

export function formatScore(innings?: InningsState): string {
  if (!innings) {
    return 'Yet to bat';
  }
  return `${innings.runs}/${innings.wickets} (${innings.overs})`;
}

export function formatRate(value?: number): string {
  if (value === undefined || !Number.isFinite(value)) {
    return '0.00';
  }
  return value.toFixed(2);
}

export function formatTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function getBallBadgeTone(token: string): string {
  if (token === 'W') return 'bg-red-600 text-white border-red-500';
  if (token === '6') return 'bg-emerald-600 text-white border-emerald-400';
  if (token === '4') return 'bg-sky-600 text-white border-sky-400';
  if (token === 'Wd' || token === 'Nb') return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
  if (token === '0') return 'bg-slate-800 text-slate-400 border-slate-700';
  return 'bg-slate-700 text-slate-100 border-slate-600';
}

export function humanizePredictionSelection(selection: string): string {
  const map: Record<string, string> = {
    dot: 'Dot Ball (0)',
    '1': '1 Run',
    '2': '2 Runs',
    '3': '3 Runs',
    '4': 'Boundary (4)',
    '6': 'Maximum (6)',
    wicket: 'Wicket (W)',
    extra: 'Extra (Wd/Nb)',
    under_6: 'Under 6 Runs',
    '6_to_10': '6–10 Runs',
    '11_to_15': '11–15 Runs',
    '16_plus': '16+ Runs',
  };
  return map[selection] ?? selection;
}
