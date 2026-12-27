import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants.ts';
import { useAuth } from '../hooks/useAuth.ts';
import { Spinner } from '../components/common/Spinner.tsx';

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Spinner label="Checking session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Outlet />;
}
