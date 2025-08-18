import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

// Mobile fullscreen overlay with enter/exit animations
const MobileMenuOverlay = ({
  navLinks,
  locationPath,
  user,
  onClose,
  onSignOut,
}: {
  navLinks: { to: string; label: string }[];
  locationPath: string;
  user: any;
  onClose: () => void; // called after exit animation completes
  onSignOut: () => Promise<void>;
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // trigger enter animation
    const t = setTimeout(() => setShow(true), 10);
    return () => clearTimeout(t);
  }, []);

  // Close on ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleRequestClose = () => {
    // Close immediately for reliability
    onClose();
  };

  const handleSignOutClick = async () => {
    await onSignOut();
    handleRequestClose();
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className={`md:hidden fixed inset-0 z-[70] transition-opacity duration-300 ${
        show ? 'opacity-100' : 'opacity-0'
      } bg-black/60 backdrop-blur-2xl pointer-events-auto h-dvh h-screen w-screen`}
    >
      {/* Layering container */}
      <div className="relative w-full h-full min-h-full">
        {/* Backdrop (behind content) */}
        <div
          className="absolute inset-0 z-10"
          aria-hidden="true"
          onClick={handleRequestClose}
          onTouchStart={handleRequestClose}
        />

        {/* Close button (top layer) */}
        <button
          aria-label="Close menu"
          type="button"
          onClick={(e) => { e.stopPropagation(); handleRequestClose(); }}
          onTouchStart={(e) => { e.stopPropagation(); handleRequestClose(); }}
          className="absolute z-50 top-4 right-4 h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md pointer-events-auto"
        >
          <X size={20} />
        </button>

        {/* Centered menu content with slide-up (middle layer) */}
        <div
          className={`relative z-40 w-full h-full min-h-full flex flex-col items-center justify-center gap-6 px-6 transform transition-transform duration-300 ease-out ${
            show ? 'translate-y-0' : 'translate-y-3'
          } pointer-events-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={handleRequestClose}
              className={`text-white/95 hover:text-white text-2xl font-semibold transition-colors ${
                locationPath === link.to ? 'text-white' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-4">
            {user ? (
              <Button onClick={handleSignOutClick} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
                Sign Out
              </Button>
            ) : (
              <Link to="/auth" onClick={handleRequestClose}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const Navbar = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const toggleMobileMenu = () => {
    if (isClosing) return;
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Centralized close with cooldown to avoid click-through reopen
  const closeMenu = () => {
    setIsClosing(true);
    setIsMobileMenuOpen(false);
    setTimeout(() => setIsClosing(false), 300);
  };

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobileMenuOpen]);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 transition-colors duration-300 backdrop-blur-md bg-neutral-800/20 border-b border-white/20 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          <Link to="/" className="text-xl font-bold text-blue-600">
            Simpler Technologies
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-gray-600 hover:text-gray-900 transition-colors ${
                  location.pathname === link.to ? 'text-blue-600 font-medium' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {user ? (
              <Button onClick={handleSignOut} className="bg-blue-500 hover:bg-blue-600 text-white">
                Sign Out
              </Button>
            ) : (
              <Link to="/auth">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white">Sign In</Button>
              </Link>
            )}
          </div>

          {/* Menu Button - Mobile Only (hidden while open) */}
          <div className="md:hidden">
            {!isMobileMenuOpen && (
              <button
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                disabled={isClosing}
                className={`h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 transition flex items-center justify-center ${isClosing ? 'pointer-events-none opacity-90' : ''}`}
              >
                <span className="sr-only">Open menu</span>
                <div className="flex flex-col items-center justify-center gap-[3px]">
                  <span className="block w-5 h-0.5 bg-white rounded"></span>
                  <span className="block w-5 h-0.5 bg-white rounded"></span>
                  <span className="block w-5 h-0.5 bg-white rounded"></span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Fullscreen Glass Menu with animation */}
        {isMobileMenuOpen && (
          <MobileMenuOverlay
            navLinks={navLinks}
            locationPath={location.pathname}
            user={user}
            onClose={closeMenu}
            onSignOut={handleSignOut}
          />
        )}
      </div>
    </nav>
  );
};