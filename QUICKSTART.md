# 🚀 Quick Start Guide

Get the Job Portal multi-project frontend up and running in 5 minutes.

## Prerequisites

- **Node.js 20+**
- **npm** or **yarn**

## 1. Clone & Install

```bash
# Option A: Automated setup (recommended)
./setup.sh

# Option B: Manual setup
cd shared-ui && npm install && npm run build
cd ../jobseeker-frontend && npm install
cd ../employer-frontend && npm install
cd ../admin-frontend && npm install
```

## 2. Run All Frontends

Open **3 separate terminals**:

### Terminal 1: Jobseeker App
```bash
cd jobseeker-frontend
npm run dev
```
✅ Running on [http://localhost:5000](http://localhost:5000)

### Terminal 2: Employer App
```bash
cd employer-frontend
npm run dev
```
✅ Running on [http://localhost:5001](http://localhost:5001)

### Terminal 3: Admin App
```bash
cd admin-frontend
npm run dev
```
✅ Running on [http://localhost:5002](http://localhost:5002)

## 3. Test the Applications

### Jobseeker Frontend (Port 5000)
- Visit: http://localhost:5000
- Features:
  - Job search page
  - Login/Register forms
  - Mock job listings

### Employer Frontend (Port 5001)
- Visit: http://localhost:5001
- Features:
  - Post Job form
  - Applicants list with ATS
  - Analytics dashboard with charts

### Admin Frontend (Port 5002)
- Visit: http://localhost:5002
- Features:
  - Platform analytics
  - User management table
  - System metrics

## 4. Project Structure

```
.
├── shared-ui/             # Component library (builds to dist/)
├── jobseeker-frontend/    # Jobseeker app (port 5000)
├── employer-frontend/     # Employer app (port 5001)
└── admin-frontend/        # Admin app (port 5002)
```

## 5. Key Files to Explore

### Shared UI Components
```
shared-ui/src/components/
├── Button/Button.tsx      # Variant-based button
├── Input/Input.tsx        # Form input with validation
├── Card/Card.tsx          # Container component
└── Badge/Badge.tsx        # Status badges
```

### Authentication
```
jobseeker-frontend/src/features/auth/
├── api/authApi.ts         # Login/register API
├── slices/authSlice.ts    # Redux auth state
├── utils/tokenManager.ts  # JWT token handling
└── components/
    ├── LoginForm.tsx      # Login UI with validation
    └── RegisterForm.tsx   # Register UI
```

### Redux Store
```
jobseeker-frontend/src/app/
├── store.ts               # Redux store config
└── hooks.ts               # Typed useAppDispatch/useAppSelector
```

### Routing
```
jobseeker-frontend/src/routes/
├── index.tsx              # Route configuration
├── ProtectedRoute.tsx     # Auth + role validation
└── PublicRoute.tsx        # Redirect if authenticated
```

## 6. Making Changes to Shared UI

When you modify components in `shared-ui`:

```bash
# Terminal in shared-ui
cd shared-ui
npm run dev  # Watch mode - auto-rebuilds

# Components are automatically updated in all frontends
```

## 7. Common Tasks

### Add a New Component to Shared UI
```bash
cd shared-ui/src/components
mkdir Alert
touch Alert/Alert.tsx Alert/index.ts

# Export in shared-ui/src/index.ts
export * from './components/Alert';
```

### Add a New Feature to Jobseeker
```bash
cd jobseeker-frontend/src/features
mkdir saved-jobs
cd saved-jobs
mkdir api components pages slices types
```

### Update Environment Variables
```bash
# Edit .env.development in each frontend
VITE_API_BASE_URL=http://localhost:8080/api
```

## 8. Building for Production

```bash
# Build shared-ui first
cd shared-ui
npm run build

# Build each frontend
cd ../jobseeker-frontend
npm run build:production  # Output: dist/

cd ../employer-frontend
npm run build:production  # Output: dist/

cd ../admin-frontend
npm run build:production  # Output: dist/
```

## 9. Troubleshooting

### Shared UI not updating?
```bash
cd shared-ui
npm run build
# Restart frontend dev servers
```

### Port already in use?
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in vite.config.ts
server: {
  port: 5005,  // New port
}
```

### TypeScript errors?
```bash
npm run type-check  # Check for type errors
rm -rf node_modules && npm install  # Clean reinstall
```

## 10. Next Steps

- 📖 Read [README.md](./README.md) for full documentation
- 🏗️ Study [ARCHITECTURE.md](./ARCHITECTURE.md) for design decisions
- 🔐 Implement real backend API integration
- 🎨 Customize Tailwind theme in `tailwind.config.js`
- 📊 Add more features to each frontend

## 11. Tech Stack Quick Reference

| Technology | Purpose | Docs |
|------------|---------|------|
| React 18 | UI Framework | [docs](https://react.dev) |
| TypeScript | Type Safety | [docs](https://www.typescriptlang.org) |
| Vite | Build Tool | [docs](https://vitejs.dev) |
| Redux Toolkit | State Management | [docs](https://redux-toolkit.js.org) |
| React Router | Routing | [docs](https://reactrouter.com) |
| Tailwind CSS | Styling | [docs](https://tailwindcss.com) |
| React Hook Form | Forms | [docs](https://react-hook-form.com) |
| Zod | Validation | [docs](https://zod.dev) |

---

**🎉 You're all set! Start building amazing features.**

Need help? Check the detailed docs or open an issue.
