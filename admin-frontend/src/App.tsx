import { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './shared/components/layouts/MainLayout';
import PlatformDashboard from './features/analytics/pages/PlatformDashboard';
import UsersManagementPage from './features/users/pages/UsersManagementPage';
import { TokenManager } from './features/auth/utils/tokenManager';
import { config } from './config/env';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute allowedRoles={['ADMIN']} />,
    children: [
      {
        index: true,
        element: (
          <MainLayout>
            <PlatformDashboard />
          </MainLayout>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <MainLayout>
            <PlatformDashboard />
          </MainLayout>
        ),
      },
      {
        path: 'users',
        element: (
          <MainLayout>
            <UsersManagementPage />
          </MainLayout>
        ),
      },
      {
        path: 'analytics',
        element: (
          <MainLayout>
            <PlatformDashboard />
          </MainLayout>
        ),
      },
    ],
  },
]);

function App() {
  useEffect(() => {
    const role = TokenManager.getUserRole();

    if (role && role !== 'ADMIN') {
      const roleUrls: Record<string, string> = {
        EMPLOYER: config.employerAppUrl,
        ADMIN: config.adminAppUrl,
        JOBSEEKER: config.jobseekerAppUrl,
      };

      window.location.href = roleUrls[role] || roleUrls.JOBSEEKER;
    }
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
