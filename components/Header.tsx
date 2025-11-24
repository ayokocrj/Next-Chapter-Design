import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#F8F6F2] shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <Link to="/" className="flex flex-col group">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#F5A623] rounded-tl-lg rounded-br-lg flex-shrink-0"></div>
                <span className={`font-heading font-bold text-2xl tracking-tight ${scrolled ? 'text-[#2E3144]' : 'text-[#2E3144]'}`}>
                next<span className="font-light italic font-serif">chapter</span>
                </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#2E3144] ml-10 font-sans">
                By Design
            </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-heading text-sm font-medium uppercase tracking-wide transition-colors ${
                location.pathname === item.path ? 'text-[#F5A623]' : 'text-[#2E3144] hover:text-[#F5A623]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/discovery-call">
            <Button variant="primary" size="sm">
                Book Discovery Call
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#2E3144]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F8F6F2] shadow-xl border-t border-gray-100 py-6 md:hidden flex flex-col items-center space-y-6 animate-in slide-in-from-top-5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="font-heading text-lg font-medium text-[#2E3144]"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/discovery-call" className="w-full px-6">
             <Button fullWidth variant="primary">Book Discovery Call</Button>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;