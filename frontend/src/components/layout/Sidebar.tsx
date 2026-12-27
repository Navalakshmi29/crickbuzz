import { NavLink } from 'react-router-dom';
import { Home, Target, Trophy, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes.constants.ts';
import { cn } from '../../utils/cn.ts';

const links = [
  { to: ROUTES.HOME, label: 'Matches', icon: Home },
  { to: ROUTES.PREDICTIONS, label: 'Predictions', icon: Target },
  { to: ROUTES.LEADERBOARD, label: 'Leaderboard', icon: Trophy },
  { to: ROUTES.ASSISTANT, label: 'AI Analyst', icon: Sparkles },
];

export function Sidebar() {
  return (
    <aside className="flex gap-1 overflow-x-auto border-b border-slate-800 bg-slate-950 px-3 py-2 md:hidden">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === ROUTES.HOME}
          className={({ isActive }) =>
            cn(
              'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium',
              isActive ? 'bg-emerald-600/20 text-emerald-300' : 'text-slate-400',
            )
          }
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </NavLink>
      ))}
    </aside>
  );
}
