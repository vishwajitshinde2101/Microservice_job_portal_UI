# Job Portal Multi-Project Frontend Architecture

A production-grade, microservices-based job portal built with **separate React projects** for independent deployment.

## 🏗️ Project Structure

```
.
├── shared-ui/              # Shared component library
├── jobseeker-frontend/     # Jobseeker application (Port 5000)
├── employer-frontend/      # Employer application (Port 5001)
└── admin-frontend/         # Admin dashboard (Port 5002)
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

1. **Install shared-ui library first:**

```bash
cd shared-ui
npm install
npm run build
```

2. **Install and run each frontend:**

```bash
# Terminal 1 - Jobseeker Frontend
cd jobseeker-frontend
npm install
npm run dev
# Runs on http://localhost:5000

# Terminal 2 - Employer Frontend
cd employer-frontend
npm install
npm run dev
# Runs on http://localhost:5001

# Terminal 3 - Admin Frontend
cd admin-frontend
npm install
npm run dev
# Runs on http://localhost:5002
```

## 📦 Project Responsibilities

### **jobseeker-frontend**
- ✅ Job search & filtering
- ✅ Job applications
- ✅ Profile management
- ✅ Resume uploads
- ✅ Application tracking
- ❌ NOT job posting or employer features

### **employer-frontend**
- ✅ Job posting & management
- ✅ Applicant tracking system (ATS)
- ✅ Interview scheduling
- ✅ Analytics dashboard
- ✅ Company profile
- ❌ NOT job search as jobseeker

### **admin-frontend**
- ✅ User management
- ✅ Platform analytics
- ✅ Job moderation
- ✅ System configuration
- ❌ NOT end-user workflows

### **shared-ui**
- ✅ Design system components
- ✅ Common UI elements
- ✅ Theme tokens
- ✅ Utility hooks
- ❌ NO business logic or API calls

## 🔐 Authentication Strategy

All projects use **JWT-based authentication** with refresh tokens.

### Token Storage
- **Development**: localStorage (easier debugging)
- **Production**: HttpOnly cookies (XSS protection)

### Role Enforcement
Each frontend validates user role on mount and redirects to appropriate app:
- `JOBSEEKER` → http://localhost:5000
- `EMPLOYER` → http://localhost:5001
- `ADMIN` → http://localhost:5002

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Redux Toolkit | State Management |
| React Router v6 | Routing |
| Axios | HTTP Client |
| Tailwind CSS | Styling |
| React Hook Form + Zod | Form Handling |
| Recharts | Data Visualization |

## 🏃 Development Workflow

### Building for Production

```bash
# Build shared-ui
cd shared-ui
npm run build

# Build each frontend
cd jobseeker-frontend
npm run build:production

cd employer-frontend
npm run build:production

cd admin-frontend
npm run build:production
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## 📁 Folder Structure (Feature-Based)

```
src/
├── app/                  # Redux store configuration
├── features/             # Feature modules
│   ├── auth/
│   │   ├── api/         # Auth API calls
│   │   ├── components/  # Auth UI components
│   │   ├── slices/      # Redux slices
│   │   ├── types/       # TypeScript types
│   │   └── utils/       # Auth utilities
│   └── [feature]/       # Other features
├── shared/              # App-specific shared code
│   ├── components/      # Layouts, common components
│   ├── hooks/           # Custom hooks
│   └── utils/           # Utilities
├── lib/                 # Third-party integrations
│   └── axios/           # API client setup
├── routes/              # Route configuration
└── config/              # Environment config
```

## 🔄 Shared-UI Consumption

### Development (Local Link)
```bash
cd shared-ui
npm link

cd ../jobseeker-frontend
npm link @job-portal/shared-ui
```

### Production (NPM Package)
```bash
cd shared-ui
npm version patch
npm publish

# In consumer projects
npm install @job-portal/shared-ui@latest
```

## 🌐 Environment Variables

Create `.env.development` in each frontend:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_WS_BASE_URL=ws://localhost:8080/ws
VITE_EMPLOYER_APP_URL=http://localhost:5001
VITE_ADMIN_APP_URL=http://localhost:5002
VITE_JOBSEEKER_APP_URL=http://localhost:5000
```

## 🚢 Deployment

Each project can be deployed independently:

### Docker
```bash
cd jobseeker-frontend
docker build -t jobseeker-frontend .
docker run -p 80:80 jobseeker-frontend
```

### Static Hosting (Vercel, Netlify)
```bash
npm run build
# Upload dist/ folder
```

## 📊 Performance Optimizations

- ✅ Route-based code splitting
- ✅ Lazy loading components
- ✅ Bundle size optimization (vendor chunks)
- ✅ Tree shaking
- ✅ Image lazy loading
- ✅ Debounced search inputs

## 🎯 Interview Defense Points

### Why separate projects?
1. **Independent deployment** - Each team ships independently
2. **Performance isolation** - Admin analytics don't bloat jobseeker bundle
3. **Security boundaries** - Complete separation of concerns
4. **Team autonomy** - No merge conflicts, clear ownership

### Trade-offs
| Benefit | Cost |
|---------|------|
| ✅ Fast deployments | ❌ More infrastructure |
| ✅ Clear boundaries | ❌ Harder to share code |
| ✅ Team ownership | ❌ More repos to manage |

### When this fails
- Team < 5 developers (overhead > benefits)
- Shared features across roles (hybrid users)
- Aggressive early-stage iteration

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint code |
| `npm run type-check` | TypeScript type checking |

## 🤝 Contributing

1. Make changes in feature branches
2. Run `npm run type-check && npm run lint`
3. Test in all 3 frontends if touching shared-ui
4. Create PR with clear description

## 📄 License

MIT

---

**Built with 💙 for production-grade architecture**
