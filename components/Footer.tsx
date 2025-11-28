import React from 'react';
import { Facebook, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Brand & Nav */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">
          
          {/* Brand Column (Span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-serif text-4xl lg:text-5xl font-bold mb-8 tracking-tighter text-white">
                KING <span className="text-[#8B1F29]">&</span> ROWE
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                Dedicated to providing exceptional legal representation to the people of Hickory, Newton, and the surrounding areas. We fight for your future with integrity and aggression.
              </p>
            </div>
            
            <div className="flex gap-6 mt-auto pt-8">
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-white hover:text-black transition-all duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns (Span 2 each) */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Practice</h4>
            <ul className="space-y-4">
              {['Criminal Defense', 'Family Law', 'Estate Planning', 'Workers\' Comp', 'Traffic Law'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-[#8B1F29] transition-colors text-sm font-medium flex items-center gap-2 group">
                    {item}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Firm</h4>
            <ul className="space-y-4">
              {['Our Story', 'Attorneys', 'Case Results', 'Insights Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-300 hover:text-[#8B1F29] transition-colors text-sm font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Column (Span 4) */}
          <div className="lg:col-span-4">
             <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Locations</h4>
             <div className="space-y-6">
                <div className="w-full h-64 bg-gray-900 rounded-sm overflow-hidden grayscale invert hover:grayscale-0 hover:invert-0 transition-all duration-700 ease-in-out">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        frameBorder="0" 
                        scrolling="no" 
                        marginHeight={0} 
                        marginWidth={0} 
                        src="https://maps.google.com/maps?q=2017+N+Center+Street,+Hickory,+NC+28601&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        className="opacity-60 hover:opacity-100 transition-opacity duration-500"
                    ></iframe>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-400">
                    <div className="pl-4 border-l border-[#8B1F29]">
                        <p className="font-bold text-white mb-1 uppercase tracking-wide">Hickory</p>
                        <p>2017 N Center Street</p>
                        <p>Hickory, NC 28601</p>
                    </div>
                    <div className="pl-4 border-l border-gray-800 hover:border-[#8B1F29] transition-colors">
                        <p className="font-bold text-white mb-1 uppercase tracking-wide">Newton</p>
                        <p>11 East A Street</p>
                        <p>Newton, NC 28658</p>
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Disclaimer */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-3xl">
             <p className="text-[#8B1F29] text-xs font-bold uppercase tracking-wider mb-4">
                 Serving Catawba, Caldwell, & Burke Counties
             </p>
             <p className="text-[10px] text-gray-600 leading-relaxed text-justify">
                Please consult an attorney for advice about your individual situation. This site and its information is not legal advice, nor is it intended to be. Feel free to get in touch by electronic mail, letters, or phone calls. Contacting us does not create an attorney-client relationship. Until an attorney-client relationship is established, please withhold from sending any confidential information to us.
             </p>
             <p className="text-[10px] text-gray-500 mt-4">
                &copy; {new Date().getFullYear()} King & Rowe, Attorneys At Law. All rights reserved.
             </p>
          </div>

          <div className="flex gap-6 text-[10px] text-gray-400 uppercase tracking-widest font-semibold whitespace-nowrap">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;