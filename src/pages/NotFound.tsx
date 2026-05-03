import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-cream min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-4 max-w-lg mx-auto">
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent">
          <Search size={36} />
        </div>
        <h1 className="text-5xl font-serif font-bold text-text-heading mb-3">404</h1>
        <p className="text-lg font-serif text-text-body mb-2">Page Not Found</p>
        <p className="text-sm text-text-light font-sans mb-8 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
        </p>
        <Link to="/">
          <Button>
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
