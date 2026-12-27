import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants.ts';
import { useAuth } from '../hooks/useAuth.ts';
import { Button } from '../components/common/Button.tsx';
import { Input } from '../components/common/Input.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [favoriteTeam, setFavoriteTeam] = useState('IND');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register({
        username,
        email,
        password,
        favoriteTeam: favoriteTeam || undefined,
      });
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-white">Create your account</h1>
        <p className="mt-1 text-xs text-slate-400">
          Start with 1,000 free prediction points and climb the leaderboard.
        </p>
      </div>

      {error && <ErrorBanner message={error} />}

      <Input
        id="register-username"
        label="Username"
        placeholder="cricket_pro"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <Input
        id="register-email"
        type="email"
        label="Email address"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        id="register-password"
        type="password"
        label="Password (min 8 chars)"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <Input
        id="register-team"
        label="Favorite Team Code (optional)"
        placeholder="IND"
        value={favoriteTeam}
        onChange={(e) => setFavoriteTeam(e.target.value.toUpperCase())}
      />

      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? 'Creating account...' : 'Create Account'}
      </Button>

      <p className="text-center text-xs text-slate-400">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-emerald-400 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
