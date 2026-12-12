import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import clsx from 'clsx';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On the Deep TMS page, "Book a Consultation" jumps to that page's own
  // booking form (DeepTms scrolls to the hash) instead of the general contact page.
  const bookingTarget = location.pathname === '/deeptms' ? '/deeptms#consultation' : '/contact';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blogs & Research', path: '/research' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Toolkit', path: '/selfhelp' },
    { name: 'Deep TMS', path: '/deeptms' },
    // "Contact" omitted: the "Book a Consultation" button already links to /contact.
  ];

  return (
    <header 
      className={clsx(
        'fixed w-full z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#F7C7DB] shadow-sm py-2 border-b border-brand/15'
          : 'bg-[#F7C7DB]/90 backdrop-blur-md py-4'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
             <div className="bg-accent/10 p-2 rounded-full group-hover:bg-accent/20 transition-colors duration-300">
                <img src="/favicon.svg" alt="Logo" className="w-5 h-5" />
             </div>
             <div>
                <span className="text-xl md:text-2xl font-header font-semibold text-brand tracking-tight block leading-tight whitespace-nowrap">
                  Dr. Ravi Raj Timasina
                </span>
                <span className="text-xs text-text-light uppercase tracking-widest hidden sm:block font-header">
                  Consultant Psychiatrist
                </span>
             </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-5 2xl:space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={clsx(
                  "text-sm font-header font-medium transition-colors relative group whitespace-nowrap",
                  location.pathname === link.path 
                    ? 'text-accent' 
                    : 'text-text-body hover:text-accent'
                )}
              >
                {link.name}
                <span className={clsx(
                  "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300",
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                )}></span>
              </Link>
            ))}
            <Link to={bookingTarget}>
              <Button variant="outline" className="text-sm px-5 py-2 whitespace-nowrap">
                Book a Consultation
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 text-text-heading hover:text-accent transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="xl:hidden bg-white border-b border-gray-100 absolute w-full left-0 shadow-card animate-in slide-in-from-top-4 fade-in duration-200">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  "text-sm font-header font-medium py-2 transition-colors",
                  location.pathname === link.path ? 'text-accent bg-accent/5 pl-3 border-l-2 border-accent rounded-r-md' : 'text-text-body'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to={bookingTarget} onClick={() => setIsMenuOpen(false)}>
              <Button fullWidth variant="outline" className="text-sm">
                Book a Consultation
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
