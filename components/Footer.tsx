import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2E3144] text-[#F8F6F2] pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-[#F5A623] rounded-tl rounded-br"></div>
                <span className="font-heading font-bold text-xl tracking-tight text-white">
                next<span className="font-light italic font-serif">chapter</span>
                </span>
            </div>
            <p className="opacity-80 leading-relaxed mb-6 text-sm">
              Helping midlife professionals gain clarity, purpose, momentum, and legacy in their next stage of life.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#F5A623] transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-[#F5A623] transition-colors"><Instagram size={20} /></a>
              <a href="mailto:hello@nextchapter.com" className="hover:text-[#F5A623] transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-[#F5A623]">Explore</h4>
            <ul className="space-y-3 text-sm opacity-90">
              <li><Link to="/about" className="hover:text-[#F5A623]">About Stephen</Link></li>
              <li><Link to="/programs" className="hover:text-[#F5A623]">Programs</Link></li>
              <li><Link to="/tools" className="hover:text-[#F5A623]">Tools & Assessments</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#F5A623]">Success Stories</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
             <h4 className="font-heading font-bold text-lg mb-6 text-[#F5A623]">Programs</h4>
             <ul className="space-y-3 text-sm opacity-90">
               <li><Link to="/programs" className="hover:text-[#F5A623]">Foundations</Link></li>
               <li><Link to="/programs" className="hover:text-[#F5A623]">The Journey (Flagship)</Link></li>
               <li><Link to="/programs" className="hover:text-[#F5A623]">Private Journey</Link></li>
               <li><Link to="/programs" className="hover:text-[#F5A623]">Voyage Retreats</Link></li>
             </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-[#F5A623]">Get in Touch</h4>
            <p className="text-sm opacity-90 mb-4">Ready to design your next chapter?</p>
            <Link to="/discovery-call">
                <button className="border border-[#F5A623] text-[#F5A623] px-6 py-2 text-sm font-heading hover:bg-[#F5A623] hover:text-[#2E3144] transition-colors duration-300">
                Book a Call
                </button>
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Next Chapter by Design. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;