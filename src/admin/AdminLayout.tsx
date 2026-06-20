import { NavLink, Outlet, useNavigate } from 'react-router-dom';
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
  { to: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { to: '/admin/moods', label: 'Mood Prompt', icon: Smile },
  { to: '/admin/submissions', label: 'Submissions', icon: Mail },
  { to: '/admin/results', label: 'Assessments', icon: BarChart3 },
];

export function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col fixed h-full">
        <div className="p-5 border-b border-gray-100">
          <h1 className="font-serif font-bold text-text-heading text-lg">Admin Panel</h1>
          <p className="text-xs text-text-light font-sans">Ravi Portfolio</p>
        </div>
        <nav className="flex-grow p-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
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
      <main className="flex-grow ml-60 p-8">
        <Outlet />
      </main>
    </div>
  );
}
