
import React from 'react';
import { Cat, Instagram, Twitter, Facebook } from 'lucide-react';
import { Language, TranslationStrings } from '../types';

interface FooterProps {
  lang: Language;
  t: TranslationStrings;
}

const Footer: React.FC<FooterProps> = ({ lang, t }) => {
  return (
    <footer className="hidden md:block bg-slate-900 text-slate-400 py-10 px-4 md:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
           <div className="bg-amber-100/10 p-2 rounded-full border border-amber-200/20">
             <Cat size={20} className="text-amber-500 fill-amber-500" />
           </div>
           <span className="brand-font text-xl text-white tracking-tight">QPON X</span>
        </div>

        {/* Simplified Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
          <a href="#" className="hover:text-amber-500 transition-colors">{t.categories.restaurant}</a>
          <a href="#" className="hover:text-amber-500 transition-colors">{t.categories.coffee}</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
           <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
             <Instagram size={18} />
           </a>
           <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
             <Twitter size={18} />
           </a>
           <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-all">
             <Facebook size={18} />
           </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800/50 text-center text-[10px] md:text-xs uppercase tracking-widest text-slate-500">
        <p>© 2026 QPON X Global. Indonesia Lifestyle Guide.</p>
      </div>
    </footer>
  );
};

export default Footer;
