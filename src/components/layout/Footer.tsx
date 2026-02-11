import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, BookOpen } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Research', path: '/research' },
    { name: 'Wellness Check-in', path: '/assessment' },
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
            {/* Social icons */}
            <div className="flex items-center gap-2 mt-5">
              <a href="https://www.facebook.com/mentalhealthpokhara/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="https://x.com/RaviRajTimasina" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.linkedin.com/in/ravi-raj-timasina/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="https://www.researchgate.net/profile/Ravi-Timasina" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-text-light hover:text-accent hover:border-accent transition-colors">
                <BookOpen className="w-3.5 h-3.5" />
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
                  <p className="text-sm text-text-body font-sans">Pokhara, Kaski, Nepal</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+9779800000000" className="text-sm text-text-body hover:text-accent transition-colors font-sans">+977 9800000000</a>
                  <p className="text-xs text-text-light font-sans">Sun - Fri, 9am - 5pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <a href="mailto:info@drraviraj.com" className="text-sm text-text-body hover:text-accent transition-colors font-sans">info@drraviraj.com</a>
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
