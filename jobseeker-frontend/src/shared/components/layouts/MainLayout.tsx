import { ReactNode, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button, Badge } from '@job-portal/shared-ui';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logoutThunk } from '@/features/auth/slices/authSlice';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppSelector((state) => state.auth);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    navigate('/auth/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/jobs/search', label: 'Jobs', icon: '💼' },
    { path: '/applications', label: 'Applications', icon: '📋', badge: 3 },
    { path: '/companies', label: 'Companies', icon: '🏢' },
    { path: '/services', label: 'Services', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Main Navbar */}
          <div className="flex h-16 items-center justify-between">
            {/* Left Section - Logo and Nav */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-2xl text-white">
                  J
                </div>
                <span className="text-xl font-bold text-gray-900">JobPortal</span>
              </Link>

              {/* Navigation Links */}
              <nav className="hidden space-x-1 md:flex">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative flex items-center space-x-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                    {link.badge && (
                      <Badge variant="danger" size="sm" className="ml-1">
                        {link.badge}
                      </Badge>
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Right Section - User Menu */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100">
                <span className="text-xl">🔔</span>
                <span className="absolute right-1 top-1 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                </span>
              </button>

              {/* Messages */}
              <button className="rounded-lg p-2 text-gray-600 hover:bg-gray-100">
                <span className="text-xl">💬</span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-2 rounded-lg border border-gray-200 bg-white px-3 py-2 hover:bg-gray-50"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                  <div className="hidden text-left md:block">
                    <div className="text-sm font-medium text-gray-900">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-xs text-gray-500">View Profile</div>
                  </div>
                  <span className="text-gray-400">▼</span>
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowProfileMenu(false)}
                    />
                    <div className="absolute right-0 z-20 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
                      <div className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white">
                            {user?.firstName?.[0] || 'U'}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {user?.firstName} {user?.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{user?.email}</div>
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-gray-100">
                        <Link
                          to="/profile"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <span>👤</span>
                          <span>My Profile</span>
                        </Link>
                        <Link
                          to="/applications"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <span>📋</span>
                          <span>My Applications</span>
                        </Link>
                        <Link
                          to="/saved-jobs"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <span>❤️</span>
                          <span>Saved Jobs</span>
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50"
                          onClick={() => setShowProfileMenu(false)}
                        >
                          <span>⚙️</span>
                          <span>Settings</span>
                        </Link>
                      </div>
                      <div className="border-t border-gray-100">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center space-x-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                        >
                          <span>🚪</span>
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">For Job Seekers</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/jobs/search" className="hover:text-blue-600">Search Jobs</Link></li>
                <li><Link to="/companies" className="hover:text-blue-600">Browse Companies</Link></li>
                <li><Link to="/resume-builder" className="hover:text-blue-600">Resume Builder</Link></li>
                <li><Link to="/career-advice" className="hover:text-blue-600">Career Advice</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">For Employers</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/post-job" className="hover:text-blue-600">Post a Job</Link></li>
                <li><Link to="/pricing" className="hover:text-blue-600">Pricing</Link></li>
                <li><Link to="/recruitment-solutions" className="hover:text-blue-600">Solutions</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-blue-600">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">Connect</h3>
              <div className="flex space-x-4">
                <button className="text-2xl hover:opacity-70">📘</button>
                <button className="text-2xl hover:opacity-70">🐦</button>
                <button className="text-2xl hover:opacity-70">📷</button>
                <button className="text-2xl hover:opacity-70">💼</button>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            © 2024 JobPortal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
