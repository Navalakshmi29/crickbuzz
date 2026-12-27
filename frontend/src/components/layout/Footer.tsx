import { APP_NAME } from '../../constants/app.constants.ts';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
      <p>
        {APP_NAME} · Real-time cricket scores, ball-by-ball commentary, live predictions &amp; AI
        analytics.
      </p>
    </footer>
  );
}
