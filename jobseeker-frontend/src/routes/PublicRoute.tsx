import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';

export function PublicRoute() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  // Already logged in, redirect to main app
  if (isAuthenticated) {
    return <Navigate to="/jobs/search" replace />;
  }

  return <Outlet />;
}
