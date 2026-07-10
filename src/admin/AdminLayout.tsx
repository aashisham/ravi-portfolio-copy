import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Stethoscope,
  GraduationCap,
  ClipboardList,
  FolderDown,
  Calendar,
  Video,
  Quote,
  Smile,
  Mail,
  BarChart3,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { signOut } from './auth';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/articles', label: 'Articles', icon: FileText },
  { to: '/admin/services', label: 'Services', icon: Stethoscope },
  { to: '/admin/programs', label: 'Programs', icon: GraduationCap },
  { to: '/admin/tools', label: 'Tools', icon: ClipboardList },
  { to: '/admin/resources', label: 'Resources', icon: FolderDown },
  { to: '/admin/events', label: 'Events', icon: Calendar },
  { to: '/admin/videos', label: 'Videos', icon: Video },
  { to: '/admin/testimonials', label: 'Reviews', icon: Quote },
  { to: '/admin/moods', label: 'Mood Prompt', icon: Smile },
  { to: '/admin/submissions', label: 'Submissions', icon: Mail },
  { to: '/admin/results', label: 'Assessments', icon: BarChart3 },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-30 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
        <span className="font-serif font-bold text-text-heading">Admin Panel</span>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2 text-text-body hover:text-accent">
          <Menu size={22} />
        </button>
      </div>

      {/* Backdrop (mobile) */}
      {open && <div className="lg:hidden fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />}

      {/* Sidebar — static on lg, slide-in drawer on mobile */}
      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-200 flex flex-col z-50 transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-5 border-b border-gray-100 flex items-start justify-between">
          <div>
            <h1 className="font-serif font-bold text-text-heading text-lg">Admin Panel</h1>
            <p className="text-xs text-text-light font-sans">Ravi Portfolio</p>
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="lg:hidden p-1 text-text-light hover:text-accent">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-grow p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-sans font-medium transition-colors',
                  isActive ? 'bg-accent/10 text-accent' : 'text-text-body hover:bg-cream'
                )
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-sans font-medium text-text-body hover:bg-cream w-full transition-colors"
          >
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="lg:ml-60 p-4 lg:p-8 pt-20 lg:pt-8">
        <Outlet />
      </main>
    </div>
  );
}
