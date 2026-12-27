import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants.ts';
import { useAuth } from '../hooks/useAuth.ts';
import { Button } from '../components/common/Button.tsx';
import { Input } from '../components/common/Input.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-white">Welcome back</h1>
        <p className="mt-1 text-xs text-slate-400">
          Sign in to place live predictions and join match chat.
        </p>
      </div>

      {error && <ErrorBanner message={error} />}

      <Input
        id="login-email"
        type="email"
        label="Email address"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        id="login-password"
        type="password"
        label="Password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? 'Signing in...' : 'Sign In'}
      </Button>

      <p className="text-center text-xs text-slate-400">
        New to CrickPulse?{' '}
        <Link to={ROUTES.REGISTER} className="font-semibold text-emerald-400 hover:underline">
          Create free account
        </Link>
      </p>
    </form>
  );
}
