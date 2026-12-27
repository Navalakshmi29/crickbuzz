import { Route, Routes } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants.ts';
import { MainLayout } from '../layouts/MainLayout.tsx';
import { AuthLayout } from '../layouts/AuthLayout.tsx';
import { ProtectedRoute } from './ProtectedRoute.tsx';
import { HomePage } from '../pages/HomePage.tsx';
import { MatchCenterPage } from '../pages/MatchCenterPage.tsx';
import { PredictionsPage } from '../pages/PredictionsPage.tsx';
import { LeaderboardPage } from '../pages/LeaderboardPage.tsx';
import { AssistantPage } from '../pages/AssistantPage.tsx';
import { LoginPage } from '../pages/LoginPage.tsx';
import { RegisterPage } from '../pages/RegisterPage.tsx';
import { NotFoundPage } from '../pages/NotFoundPage.tsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.MATCH_CENTER()} element={<MatchCenterPage />} />
        <Route path={ROUTES.LEADERBOARD} element={<LeaderboardPage />} />
        <Route path={ROUTES.ASSISTANT} element={<AssistantPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.PREDICTIONS} element={<PredictionsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      </Route>
    </Routes>
  );
}
