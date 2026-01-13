import React, { useState, useEffect } from 'react';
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

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Research', path: '/research' },
    { name: 'Wellness Check-in', path: '/assessment' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={clsx(
        'fixed w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-primary/95 backdrop-blur-sm shadow-md py-2' : 'bg-primary py-4'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
             <div className="bg-white p-2 rounded-full shadow-sm group-hover:scale-110 transition-transform duration-300">
                <img src="/favicon.svg" alt="Logo" className="w-6 h-6" />
             </div>
             <div>
                <span className="text-xl md:text-2xl font-bold text-text-main tracking-tight block leading-none">
                  Dr. Ravi Raj Timasina
                </span>
                <span className="text-xs text-text-main/80 uppercase tracking-widest hidden sm:block">
                  Consultant Psychiatrist
                </span>
             </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={clsx(
                  "text-text-main font-medium hover:text-cta transition-colors relative group",
                  location.pathname === link.path ? 'text-cta' : 'text-text-main'
                )}
              >
                {link.name}
                <span className={clsx(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-cta transition-all group-hover:w-full",
                  location.pathname === link.path ? 'w-full' : 'w-0'
                )}></span>
              </Link>
            ))}
            <Link to="/contact">
              <Button variant="primary" className="shadow-lg">Book Appointment</Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-text-main hover:text-cta transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0 animate-in slide-in-from-top-4 fade-in duration-200">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base font-medium py-2 transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-600'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
              <Button fullWidth>Book Appointment</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
