import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Stethoscope, ClipboardList, Mail, BarChart3, Calendar, Video } from 'lucide-react';
import { listAll } from '../adminApi';

const CARDS = [
  { table: 'articles', label: 'Articles', icon: FileText, to: '/admin/articles' },
  { table: 'services', label: 'Services', icon: Stethoscope, to: '/admin/services' },
  { table: 'tools', label: 'Tools', icon: ClipboardList, to: '/admin/tools' },
  { table: 'events', label: 'Events', icon: Calendar, to: '/admin/events' },
  { table: 'videos', label: 'Videos', icon: Video, to: '/admin/videos' },
  { table: 'contact_submissions', label: 'Submissions', icon: Mail, to: '/admin/submissions' },
  { table: 'assessment_results', label: 'Assessments', icon: BarChart3, to: '/admin/results' },
] as const;

export function Dashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    CARDS.forEach((c) => {
      listAll(c.table)
        .then((rows) => setCounts((prev) => ({ ...prev, [c.table]: rows.length })))
        .catch(() => setCounts((prev) => ({ ...prev, [c.table]: 0 })));
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-text-heading mb-1">Dashboard</h1>
      <p className="text-sm text-text-light font-sans mb-8">Manage your site content and submissions.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CARDS.map(({ table, label, icon: Icon, to }) => (
          <Link key={table} to={to} className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-sans text-text-light">{label}</p>
                <p className="text-3xl font-serif font-bold text-text-heading mt-1">
                  {counts[table] ?? '—'}
                </p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <Icon size={22} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
