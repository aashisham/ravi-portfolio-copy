import { Routes, Route, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useSession } from './auth';
import { AdminLayout } from './AdminLayout';
import { Login } from './Login';
import { Dashboard } from './pages/Dashboard';
import { ArticlesAdmin } from './pages/ArticlesAdmin';
import { ServicesAdmin } from './pages/ServicesAdmin';
import { ProgramsAdmin } from './pages/ProgramsAdmin';
import { ToolsAdmin } from './pages/ToolsAdmin';
import { ResourcesAdmin } from './pages/ResourcesAdmin';
import { EventsAdmin } from './pages/EventsAdmin';
import { VideosAdmin } from './pages/VideosAdmin';
import { TestimonialsAdmin } from './pages/TestimonialsAdmin';
import { MoodOptionsAdmin } from './pages/MoodOptionsAdmin';
import { SubmissionsAdmin } from './pages/SubmissionsAdmin';
import { ResultsAdmin } from './pages/ResultsAdmin';

export default function AdminApp() {
  const { session, loading } = useSession();

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  if (!session) {
    // Any non-login admin path falls back to the login screen.
    return (
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="login" element={<Navigate to="/admin" replace />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="articles" element={<ArticlesAdmin />} />
        <Route path="services" element={<ServicesAdmin />} />
        <Route path="programs" element={<ProgramsAdmin />} />
        <Route path="tools" element={<ToolsAdmin />} />
        <Route path="resources" element={<ResourcesAdmin />} />
        <Route path="events" element={<EventsAdmin />} />
        <Route path="videos" element={<VideosAdmin />} />
        <Route path="testimonials" element={<TestimonialsAdmin />} />
        <Route path="moods" element={<MoodOptionsAdmin />} />
        <Route path="submissions" element={<SubmissionsAdmin />} />
        <Route path="results" element={<ResultsAdmin />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}
