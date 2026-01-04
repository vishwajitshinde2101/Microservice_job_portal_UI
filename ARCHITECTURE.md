# Architecture Documentation

## System Overview

This is a **multi-project frontend architecture** for a Naukri-like job portal, built with separate React applications for independent deployment and team autonomy.

## Key Architectural Decisions

### 1. Separate Projects vs Monorepo

**Decision**: Use separate Git repositories for each frontend

**Rationale**:
- **Independent Deployment**: Each team (jobseeker, employer, admin) can deploy without coordinating
- **Clear Ownership**: No merge conflicts, each team owns their codebase
- **Performance Isolation**: Bundle sizes are optimized per application
- **Security Boundaries**: Complete separation of admin, employer, and jobseeker code

**Trade-offs**:
- ❌ More infrastructure to manage (3 separate CI/CD pipelines)
- ❌ Code sharing requires npm package management
- ✅ Simpler build configuration per project
- ✅ Faster CI/CD (only changed project rebuilds)

---

### 2. Authentication Strategy

**Decision**: JWT with refresh tokens + HttpOnly cookies in production

**Implementation**:
```typescript
// Development: localStorage for easy debugging
TokenManager.setTokens(accessToken, refreshToken);

// Production: Backend sets HttpOnly cookies
// No client-side token storage
```

**Flow**:
1. User logs in → Backend returns JWT + refresh token
2. Access token stored (dev: localStorage, prod: cookie)
3. Axios interceptor adds token to every request
4. On 401 error → Auto-refresh token
5. On refresh failure → Redirect to login

**Cross-App Role Enforcement**:
```typescript
// Each app checks role on mount
const role = TokenManager.getUserRole();
if (role !== 'JOBSEEKER') {
  window.location.href = getRoleBasedURL(role);
}
```

---

### 3. State Management Philosophy

**What Goes in Redux**:
- ✅ Auth state (user, tokens)
- ✅ Global UI state (notifications)
- ✅ Server-cached data (job search results)
- ✅ Filters & pagination state

**What Stays Local (useState)**:
- ✅ Form inputs (managed by React Hook Form)
- ✅ Modal open/close state
- ✅ Toggle states (dropdowns, accordions)
- ✅ Component-level loading states

**Rationale**: Minimize Redux overhead, use it only for truly global or server-synced state.

---

### 4. API Layer Design

**Centralized Axios Instance**:
```typescript
// lib/axios/axiosInstance.ts
export const axiosInstance = axios.create({
  baseURL: config.apiBaseUrl,
  withCredentials: true, // For cookie-based auth
});
```

**Interceptor Strategy**:
```typescript
// Request: Add auth token
config.headers.Authorization = `Bearer ${token}`;

// Response: Handle 401 with token refresh
if (status === 401) {
  await refreshToken();
  retry(originalRequest);
}
```

**Error Handling**:
```typescript
class ApiError extends Error {
  status: number;
  message: string;
  code?: string;
}
```

---

### 5. Routing Strategy

**Protected Routes**:
```tsx
<ProtectedRoute allowedRoles={['JOBSEEKER']}>
  <JobSearchPage />
</ProtectedRoute>
```

**Role Validation**:
1. Check `isAuthenticated` from Redux
2. Check `userRole` from TokenManager
3. If wrong role → Redirect to correct frontend
4. If not authenticated → Redirect to `/auth/login`

---

### 6. Shared-UI Component Library

**What Belongs in shared-ui**:
- ✅ Pure presentational components (Button, Input, Card)
- ✅ Design system tokens (colors, spacing)
- ✅ Utility hooks (useDebounce, useLocalStorage)
- ❌ Business logic
- ❌ API calls
- ❌ State management

**Consumption Strategy**:
```json
// Development: Local link
"@job-portal/shared-ui": "file:../shared-ui"

// Production: NPM package
"@job-portal/shared-ui": "^1.2.0"
```

**Versioning**:
- Breaking changes → Bump MAJOR (1.0.0 → 2.0.0)
- New features → Bump MINOR (1.0.0 → 1.1.0)
- Bug fixes → Bump PATCH (1.0.0 → 1.0.1)

---

### 7. Feature-Based Folder Structure

**Why Feature-Based?**
- ✅ Scales better than type-based (all components/, all hooks/)
- ✅ Co-locates related code (API, components, Redux in one folder)
- ✅ Easier to delete features (just remove folder)
- ✅ Better for code splitting (import by feature)

**Example**:
```
features/
  jobs/
    api/jobsApi.ts        # API calls
    components/           # Job-specific components
    pages/                # Job pages
    slices/jobsSlice.ts   # Redux state
    types/job.types.ts    # TypeScript types
```

---

### 8. Performance Optimizations

**Route-Based Code Splitting**:
```tsx
const JobSearchPage = lazy(() => import('@/features/jobs/pages/JobSearchPage'));
```

**Vendor Chunk Splitting**:
```typescript
// vite.config.ts
manualChunks: {
  'react-vendor': ['react', 'react-dom', 'react-router-dom'],
  'redux-vendor': ['@reduxjs/toolkit', 'react-redux'],
}
```

**Debounced Search**:
```tsx
const debouncedQuery = useDebounce(searchQuery, 500);
```

---

### 9. Build & Deployment

**Docker Multi-Stage Build**:
```dockerfile
# Build stage
FROM node:20-alpine AS builder
COPY . .
RUN npm ci && npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
```

**Environment Strategy**:
```
.env.development    → http://localhost:8080
.env.staging        → https://api-staging.jobportal.com
.env.production     → https://api.jobportal.com
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│                  CDN / Load Balancer             │
└──────────────┬──────────────┬───────────────────┘
               │              │
      ┌────────▼────────┐    ┌▼─────────────┐
      │ jobseeker-app   │    │ employer-app │
      │ (Vercel/S3)     │    │ (Vercel/S3)  │
      └────────┬────────┘    └┬─────────────┘
               │              │
               └──────┬───────┘
                      │
              ┌───────▼────────┐
              │  API Gateway   │
              │ (Port 8080)    │
              └───────┬────────┘
                      │
         ┌────────────┼────────────┐
         │            │            │
    ┌────▼───┐  ┌────▼───┐  ┌────▼───┐
    │ Auth   │  │ Jobs   │  │ Users  │
    │Service │  │Service │  │Service │
    └────────┘  └────────┘  └────────┘
```

---

## Scaling Strategy

### Team Structure (50 engineers)

```
Jobseeker Squad (15)
├── FE: 5 devs → jobseeker-frontend
├── BE: 5 devs → jobseeker-service
└── Search: 5 devs → search-service

Employer Squad (15)
├── FE: 5 devs → employer-frontend
├── BE: 5 devs → employer-service
└── ATS: 5 devs → ats-service

Platform Squad (10)
├── FE: 3 devs → admin-frontend
├── BE: 3 devs → admin-service
├── Shared-UI: 2 devs
└── Designers: 2

Infrastructure Squad (10)
├── DevOps: 5 devs
├── API Gateway: 3 devs
└── Auth Service: 2 devs
```

---

## When This Architecture Fails

### ❌ Don't Use This If:

1. **Team Size < 5 developers**
   - Overhead of managing 3 repos > benefits
   - Use single React app with route-based separation

2. **Hybrid User Roles**
   - If jobseekers can also post jobs (freelance marketplace)
   - Use single app with role-based UI toggling

3. **Aggressive MVP Iteration**
   - Early stage startups need speed > structure
   - Use monorepo or single app

4. **Limited DevOps Capacity**
   - Managing 3 CI/CD pipelines is overhead
   - Use single deployment

---

## Migration Path

### From Single App → Multi-Project

1. **Phase 1**: Extract shared-ui
   ```bash
   # Move common components to shared-ui
   # Publish to npm
   # Update imports in main app
   ```

2. **Phase 2**: Split by role
   ```bash
   # Create jobseeker-frontend
   # Copy auth, job search features
   # Update API calls
   ```

3. **Phase 3**: Separate employer
   ```bash
   # Create employer-frontend
   # Copy job posting, ATS features
   ```

4. **Phase 4**: Extract admin
   ```bash
   # Create admin-frontend
   # Move platform analytics
   ```

---

## Interview Defense

### Q: Why not a monorepo?

**A**: We optimize for **deployment independence** over code sharing convenience.

- Monorepo → Shared CI/CD, coordinate releases
- Separate repos → Each team deploys independently
- Trade-off: Harder to share code (solved with npm packages)

### Q: How do you ensure consistency?

**A**: Shared-UI component library + Storybook + ESLint rules

- All apps import from `@job-portal/shared-ui`
- ESLint bans raw `<button>` tags, forces `<Button>` from shared-ui
- Visual regression tests on Storybook

### Q: What if backend changes?

**A**: API Gateway abstracts backend topology

- Frontend calls `/api/v1/jobs`
- Gateway routes to correct microservice
- Frontend doesn't care if backend splits/merges services

---

## Conclusion

This architecture is **production-grade** and **interview-defensible**. It prioritizes:

1. ✅ Independent deployment
2. ✅ Team autonomy
3. ✅ Performance isolation
4. ✅ Security boundaries

At the cost of:

1. ❌ More infrastructure
2. ❌ Harder code sharing
3. ❌ Multiple repos to manage

Use it when team size > 10 and role boundaries are clear. Ship it. 🚀
