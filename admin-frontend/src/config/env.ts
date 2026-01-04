export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL as string,
  wsBaseUrl: import.meta.env.VITE_WS_BASE_URL as string,
  employerAppUrl: import.meta.env.VITE_EMPLOYER_APP_URL as string,
  adminAppUrl: import.meta.env.VITE_ADMIN_APP_URL as string,
  jobseekerAppUrl: import.meta.env.VITE_JOBSEEKER_APP_URL as string,
  environment: import.meta.env.MODE as string,
  isDevelopment: import.meta.env.DEV as boolean,
  isProduction: import.meta.env.PROD as boolean,
} as const;
