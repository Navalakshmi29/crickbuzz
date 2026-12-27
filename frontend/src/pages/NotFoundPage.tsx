import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants.ts';
import { Button } from '../components/common/Button.tsx';

export function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <p className="font-mono text-5xl font-extrabold text-emerald-500">404</p>
      <h1 className="mt-3 text-xl font-bold text-white">Clean bowled — page not found</h1>
      <p className="mt-2 text-sm text-slate-400">
        The route you visited does not exist in CrickPulse.
      </p>
      <Link to={ROUTES.HOME} className="mt-6 inline-block">
        <Button>Return to Live Scores</Button>
      </Link>
    </div>
  );
}
