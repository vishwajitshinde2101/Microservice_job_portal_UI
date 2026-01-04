import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { TokenManager } from './features/auth/utils/tokenManager';
import { config } from './config/env';

function App() {
  useEffect(() => {
    // Verify user has correct role for this app
    const role = TokenManager.getUserRole();

    if (role && role !== 'JOBSEEKER') {
      // Redirect to correct frontend based on role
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
