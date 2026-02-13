import React from 'react';
import { Zap, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  // Don't show navbar on dashboard routes if we were mixing layouts excessively, 
  // but here we handle layout in App.tsx. This is for the "Public" layout.

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary-600 rounded-xl text-white group-hover:bg-primary-700 transition-colors">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              Fluxora
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/features" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Features</Link>
            <Link to="/pricing" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Pricing</Link>
            <Link to="/docs" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Resources</Link>

            <div className="flex items-center gap-4 ml-4">
              <Link to="/auth?mode=login">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link to="/auth?mode=signup">
                <Button variant="primary">Start for free</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 absolute w-full shadow-xl">
          <div className="flex flex-col gap-4">
            <Link to="/features" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium p-2">Features</Link>
            <Link to="/pricing" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium p-2">Pricing</Link>
            <Link to="/auth?mode=login" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">Log in</Button>
            </Link>
            <Link to="/auth?mode=signup" onClick={() => setIsOpen(false)}>
              <Button variant="primary" className="w-full">Start for free</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};