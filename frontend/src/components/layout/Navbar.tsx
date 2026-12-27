import { Link, NavLink } from 'react-router-dom';
import { LogOut, Radio, Trophy, Sparkles, Target, Home } from 'lucide-react';
import crestUrl from '../../assets/cricket-crest.svg';
import { APP_NAME } from '../../constants/app.constants.ts';
import { ROUTES } from '../../constants/routes.constants.ts';
import { useAuth } from '../../hooks/useAuth.ts';
import { useSocket } from '../../hooks/useSocket.ts';
import { cn } from '../../utils/cn.ts';
import { Button } from '../common/Button.tsx';

const navItems = [
  { to: ROUTES.HOME, label: 'Matches', icon: Home },
  { to: ROUTES.PREDICTIONS, label: 'Predictions', icon: Target },
  { to: ROUTES.LEADERBOARD, label: 'Leaderboard', icon: Trophy },
  { to: ROUTES.ASSISTANT, label: 'AI Analyst', icon: Sparkles },
];

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { connected } = useSocket();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
            <img src={crestUrl} alt={APP_NAME} className="h-8 w-8 rounded-lg" />
            <div>
              <span className="text-base font-bold tracking-tight text-white">{APP_NAME}</span>
              <span className="ml-2 hidden items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-300 sm:inline-flex">
                <Radio className="h-2.5 w-2.5" />
                {connected ? 'Live' : 'Sync'}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100',
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold text-white">{user.username}</p>
                <p className="text-[11px] font-medium text-emerald-400">{user.points} pts</p>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} title="Sign out">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button size="sm">Join Free</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
