import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin, BookOpen, MessageCircle } from 'lucide-react';

// Custom X (formerly Twitter) icon
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Deep TMS', path: '/deeptms' },
    { name: 'Research', path: '/research' },
    { name: 'Wellness Check-in', path: '/selfhelp' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Get in Touch heading with line */}
        <div className="flex items-center mb-10">
          <h3 className="text-xl font-serif font-bold text-text-heading whitespace-nowrap pr-4">
            Get in Touch
          </h3>
          <div className="flex-grow h-px bg-gray-200"></div>
        </div>

        {/* 3-column content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-100">
          {/* Brand & Bio */}
          <div>
            <h4 className="text-lg font-serif font-bold text-text-heading mb-1">Dr. Ravi Raj Timasina</h4>
            <p className="text-xs text-accent uppercase tracking-widest font-sans mb-4">Consultant Psychiatrist</p>
            <p className="text-sm text-text-body leading-relaxed font-sans">
              A dedicated mental health professional based in Pokhara, Nepal — providing compassionate, evidence-based psychiatric care to help individuals and families lead healthier, more fulfilling lives.
            </p>
            {/* Social icons — Order: Facebook, Instagram, YouTube, LinkedIn, ResearchGate, X */}
            <div className="flex items-center gap-2 mt-5">
              <a href="https://www.facebook.com/mentalhealthpokhara/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.instagram.com/drravirajtimasina/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.youtube.com/@drravirajtimasina" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.linkedin.com/in/ravi-raj-timasina/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.researchgate.net/profile/Ravi-Timasina" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <BookOpen className="w-3.5 h-3.5" />
              </a>
              <a href="https://x.com/RaviRajTimasina" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <XIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-text-heading text-sm mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-sm text-text-body hover:text-accent transition-colors font-sans"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans font-semibold text-text-heading text-sm mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a href="https://maps.app.goo.gl/VpnYPHY2JMAqmLFr7" target="_blank" className="text-sm text-text-body font-sans"> Shantipath 10, Street no. 10-8.1 , Amarsingh, Kaski </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+9779856085995" className="text-sm text-text-body hover:text-accent transition-colors font-sans">+977 9856085995</a>
                  <p className="text-xs text-text-light font-sans">Sun - Fri, 9am - 5pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <a href="mailto:contact@drraviraj.com" className="text-sm text-text-body hover:text-accent transition-colors font-sans">contact@drraviraj.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] mt-0.5 flex-shrink-0" />
                <a
                  href="https://wa.me/9779856085995?text=Hello%20Dr.%20Ravi%20Raj%2C%20I%20would%20like%20to%20book%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-sans font-medium text-[#25D366] hover:text-[#128C7E] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-text-light text-xs font-sans">
          <p>&copy; {new Date().getFullYear()} Dr. Ravi Raj Timasina. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
