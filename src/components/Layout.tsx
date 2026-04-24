import { Link } from 'react-router-dom';
import { Phone, Menu, X, Facebook, Instagram, Twitter, MapPin, Mail, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function AnnouncementBar() {
  return (
    <div className="h-[34px] bg-primary flex items-center justify-center px-4">
      <span className="text-accent text-[10px] md:text-xs font-bold tracking-widest uppercase flex items-center gap-2">
        <Phone size={12} fill="currentColor" />
        24/7 Emergency Service Available — Call Now: (555) 123-4567
      </span>
    </div>
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-gray-100 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-10 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center skew-x-1 shrink-0">
            <span className="text-accent font-black text-2xl -skew-x-1">C</span>
          </div>
          <span className="font-display font-black text-xl tracking-tighter text-primary uppercase leading-none mt-1">
            Crawford & Sons
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-primary font-bold uppercase text-[11px] tracking-[0.2em] hover:text-accent transition-colors border-b-2 border-transparent hover:border-accent pb-1"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-accent py-2 px-6 text-xs">
            Log A Call
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary p-2 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden bg-white pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="text-primary font-display font-black text-3xl uppercase"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-8 pt-8 border-t border-gray-100 italic text-primary/60">
                <p className="flex items-center gap-2 mb-2">
                  <Phone size={18} /> (555) 123-4567
                </p>
                <p>Available 24/7 for Emergencies</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-24 md:pb-16 text-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded">
                <Phone className="text-primary" size={20} />
              </div>
              <span className="font-display font-black text-xl">CRAWFORD & SONS</span>
            </div>
            <p className="text-white/70 leading-relaxed max-w-xs">
              Providing expert HVAC solutions since 1998. Family-owned, local, and dedicated to your indoor comfort solutions.
            </p>
            <div className="flex gap-4 pt-2">
              <Facebook className="hover:text-accent cursor-pointer transition-colors" size={20} />
              <Instagram className="hover:text-accent cursor-pointer transition-colors" size={20} />
              <Twitter className="hover:text-accent cursor-pointer transition-colors" size={20} />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-accent uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-2 flex flex-col">
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <Link to="/services" className="hover:text-accent transition-colors">Services</Link>
              <Link to="/about" className="hover:text-accent transition-colors">About Our Team</Link>
              <Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
            </ul>
          </div>

          {/* Core Services */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-accent uppercase tracking-widest text-xs">Our Services</h4>
            <ul className="space-y-2 text-white/70">
              <li>Air Conditioning Repair</li>
              <li>Heating Installation</li>
              <li>Duct Cleaning & Sealing</li>
              <li>Indoor Air Quality</li>
              <li>Emergency HVAC</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-accent uppercase tracking-widest text-xs">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0" size={18} />
                <span className="text-white/70">123 HVAC Lane, Comfort City, ST 54321</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={18} />
                <span className="text-white/70 font-bold">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span className="text-white/70 underline underline-offset-4">service@crawfordsons.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-accent shrink-0" size={18} />
                <div className="text-white/70">
                  <p>Mon-Fri: 7am - 7pm</p>
                  <p>Sat: 8am - 4pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Crawford & Sons HVAC. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MobileCallBtn() {
  return (
    <a 
      href="tel:5551234567"
      className="fixed bottom-6 right-6 w-16 h-16 bg-accent rounded-full shadow-2xl flex items-center justify-center z-50 border-4 border-white md:hidden active:scale-90 transition-transform"
      aria-label="Call Now"
    >
      <Phone size={28} className="text-primary" fill="currentColor" />
    </a>
  );
}
