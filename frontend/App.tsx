import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { Menu, ChevronLeft } from 'lucide-react';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Workflows } from './pages/Workflows';
import { WorkflowBuilder } from './pages/WorkflowBuilder';
import { ExecutionLogs } from './pages/ExecutionLogs';
import { Pricing } from './pages/Pricing';
import { Profile } from './pages/Profile';
import { Auth } from './pages/Auth';
import { BlogPostPage } from './pages/BlogPost';
import {
  Blog, Community, Docs, Features, Integrations,
  Safety, ApiReference, Privacy, Terms
} from './pages/PublicPages';
import { CookiesSettings } from './pages/CookiesSettings';
import { Sidebar } from './components/Sidebar';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Determine title based on path
  const path = location.pathname.split('/')[1] || 'Dashboard';
  const title = path.charAt(0).toUpperCase() + path.slice(1);

  // Check if we should show a back button (simplistic check for demo)
  // e.g. if we were on /workflows/123, but here routes are flat mostly. 
  // We can just show it if not on /dashboard
  const showBackButton = location.pathname !== '/dashboard';

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col lg:ml-72 transition-all duration-300 min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-slate-100 flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {showBackButton ? (
              <button
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg active:scale-95 transition-transform"
                aria-label="Go back"
              >
                <ChevronLeft size={24} />
              </button>
            ) : (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg active:scale-95 transition-transform"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>
            )}
            <span className="font-bold text-lg text-slate-900">{title}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">
            AM
          </div>
        </header>

        <main className="flex-1 p-0">
          {children}
        </main>
      </div>
    </div>
  );
};

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Routes that use the dashboard layout (Sidebar + Content Area)
  const isDashboardRoute = [
    '/dashboard',
    '/workflows',
    '/logs',
    '/profile',
    '/builder' // Builder is technically full screen but authenticated
  ].some(path => location.pathname.startsWith(path));

  // Builder has its own custom full-screen layout logic inside the page itself sometimes,
  // but to keep Sidebar consistent we can wrap it or handle it separately.
  // The user requested a "Back button" and "Burger menu" access.
  // Let's use DashboardLayout for everything authenticated for consistency.

  if (isDashboardRoute) {
    // We treat builder slightly differently? No, user wants consistent access.
    // If specific pages need full screen (like Builder), they can hide UI elements via CSS or we can make Layout smarter.
    // For now, let's wrap all dashboard routes.
    if (location.pathname === '/builder') {
      // Builder handles its own layout usually to maximize space, but let's wrap it 
      // so mobile users still get the header if we want, OR we leave it as standalone 
      // but add the mobile header INSIDE Builder.
      // Let's stick to the previous pattern: Builder is standalone but we might need to add mobile nav triggers there.
      return <>{children}</>;
    }
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  // Public Routes (Landing, Auth, Pricing Public)
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/community" element={<Community />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/features" element={<Features />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/api-reference" element={<ApiReference />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<CookiesSettings />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workflows" element={<Workflows />} />
          <Route path="/builder" element={<WorkflowBuilder />} />
          <Route path="/logs" element={<ExecutionLogs />} />
          <Route path="/profile" element={<Profile />} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </Router>
  );
};

export default App;