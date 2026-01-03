import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, BookOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-primary/20 pb-12">
          
          {/* Brand & Bio */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold font-sans">Dr. Ravi Raj Timasina</h3>
              <p className="text-primary-light text-sm uppercase tracking-wider">Consultant Psychiatrist</p>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-sm">
              Supporting mental health with expertise, empathy, and evidence-based treatment. Dedicated to compassionate care in Pokhara.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Wellness Check-in', path: '/assessment' },
                { name: 'Book Appointment', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Pokhara, Kaski, Nepal<br />
                  (Near Fewa City Hospital)
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-secondary mr-3 flex-shrink-0" />
                <span className="text-gray-300">+977 9800000000</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-secondary mr-3 flex-shrink-0" />
                <span className="text-gray-300">info@drraviraj.com</span>
              </li>
            </ul>

            <div className="flex space-x-4 mt-8">
              <a href="https://www.facebook.com/mentalhealthpokhara/" className="bg-primary/50 p-2 rounded-full hover:bg-primary transition-colors hover:text-secondary group">
                <Facebook className="w-5 h-5 text-white group-hover:text-secondary" />
              </a>
              <a href="https://x.com/RaviRajTimasina" className="bg-primary/50 p-2 rounded-full hover:bg-primary transition-colors hover:text-secondary group">
                <Twitter className="w-5 h-5 text-white group-hover:text-secondary" />
              </a>
              <a href="https://www.linkedin.com/in/ravi-raj-timasina/" className="bg-primary/50 p-2 rounded-full hover:bg-primary transition-colors hover:text-secondary group">
                <Linkedin className="w-5 h-5 text-white group-hover:text-secondary" />
              </a>
                <a href="https://www.researchgate.net/profile/Ravi-Timasina" target="_blank" rel="noopener noreferrer" className="bg-primary/50 p-2 rounded-full hover:bg-primary transition-colors hover:text-secondary group" aria-label="ResearchGate">
                <BookOpen className="w-5 h-5 text-white group-hover:text-secondary" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Dr. Ravi Raj Timasina. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
