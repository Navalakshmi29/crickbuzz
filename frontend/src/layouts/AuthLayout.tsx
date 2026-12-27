import { Link, Outlet } from 'react-router-dom';
import crestUrl from '../assets/cricket-crest.svg';
import { APP_NAME } from '../constants/app.constants.ts';
import { ROUTES } from '../constants/routes.constants.ts';

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-12">
      <Link to={ROUTES.HOME} className="mb-8 flex items-center gap-2.5">
        <img src={crestUrl} alt={APP_NAME} className="h-9 w-9 rounded-lg" />
        <span className="text-xl font-bold tracking-tight text-white">{APP_NAME}</span>
      </Link>
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <Outlet />
      </div>
    </div>
  );
}
