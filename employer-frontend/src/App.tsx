import { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { MainLayout } from './shared/components/layouts/MainLayout';
import PostJobPage from './features/jobs/pages/PostJobPage';
import ApplicantsListPage from './features/applicants/pages/ApplicantsListPage';
import AnalyticsDashboard from './features/analytics/pages/AnalyticsDashboard';
import { TokenManager } from './features/auth/utils/tokenManager';
import { config } from './config/env';

const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute allowedRoles={['EMPLOYER']} />,
    children: [
      {
        index: true,
        element: (
          <MainLayout>
            <AnalyticsDashboard />
          </MainLayout>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <MainLayout>
            <AnalyticsDashboard />
          </MainLayout>
        ),
      },
      {
        path: 'jobs/post',
        element: (
          <MainLayout>
            <PostJobPage />
          </MainLayout>
        ),
      },
      {
        path: 'applicants',
        element: (
          <MainLayout>
            <ApplicantsListPage />
          </MainLayout>
        ),
      },
      {
        path: 'analytics',
        element: (
          <MainLayout>
            <AnalyticsDashboard />
          </MainLayout>
        ),
      },
    ],
  },
]);

function App() {
  useEffect(() => {
    const role = TokenManager.getUserRole();

    if (role && role !== 'EMPLOYER') {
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
