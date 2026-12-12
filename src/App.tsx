import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect, lazy, Suspense } from 'react'; // v3.1 update
import { Layout } from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import ProgramDetail from './pages/ProgramDetail';
import Contact from './pages/Contact';
import Research from './pages/Research';
import Toolkit from './pages/Toolkit';
import Breathe from './pages/Breathe';
import ScreeningTool from './pages/ScreeningTool';
import ArticlePage from './pages/ArticlePage';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Gallery from './pages/Gallery';
import DeepTms from './pages/DeepTms';

import NotFound from './pages/NotFound';

// Admin (and its heavy editor deps) load only when /admin is visited.
const AdminApp = lazy(() => import('./admin/AdminApp'));

function ScrollToTop() {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

/** Public site — wrapped in the marketing Layout (header/footer). */
function PublicSite() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/:slug" element={<ProgramDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/research" element={<Research />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/deeptms" element={<DeepTms />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/selfhelp" element={<Toolkit />} />
        <Route path="/selfhelp/breathe" element={<Breathe />} />
        <Route path="/selfhelp/:slug" element={<ScreeningTool />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Admin panel — standalone, no public header/footer; lazy-loaded */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="min-h-screen bg-cream" />}>
              <AdminApp />
            </Suspense>
          }
        />
        {/* Everything else is the public marketing site */}
        <Route path="/*" element={<PublicSite />} />
      </Routes>
    </Router>
  );
}

export default App;
