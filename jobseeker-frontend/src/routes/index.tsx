import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { AuthLayout } from '@/shared/components/layouts/AuthLayout';
import HomePage from '@/features/jobs/pages/HomePage';
import JobSearchPage from '@/features/jobs/pages/JobSearchPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute allowedRoles={['JOBSEEKER']} />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: '/auth',
    element: <PublicRoute />,
    children: [
      {
        path: 'login',
        element: (
          <AuthLayout>
            <LoginForm />
          </AuthLayout>
        ),
      },
      {
        path: 'register',
        element: (
          <AuthLayout>
            <RegisterForm />
          </AuthLayout>
        ),
      },
    ],
  },
  {
    path: '/jobs',
    element: <ProtectedRoute allowedRoles={['JOBSEEKER']} />,
    children: [
      {
        path: 'search',
        element: <JobSearchPage />,
      },
    ],
  },
]);
