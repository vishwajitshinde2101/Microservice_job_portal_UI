import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { TokenManager } from '@/features/auth/utils/tokenManager';
import { config } from '@/config/env';

interface ProtectedRouteProps {
  allowedRoles: string[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const userRole = TokenManager.getUserRole();

  // Not authenticated
  if (!isAuthenticated && !TokenManager.getAccessToken()) {
    return <Navigate to="/auth/login" replace />;
  }

  // Wrong role - redirect to correct app
  if (userRole && !allowedRoles.includes(userRole)) {
    const roleUrls: Record<string, string> = {
      EMPLOYER: config.employerAppUrl,
      ADMIN: config.adminAppUrl,
      JOBSEEKER: config.jobseekerAppUrl,
    };

    window.location.href = roleUrls[userRole] || roleUrls.JOBSEEKER;
    return null;
  }

  return <Outlet />;
}
