import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 border-2 border-gold flex items-center justify-center rotate-45">
                <span className="text-gold font-serif font-bold text-sm -rotate-45">G</span>
              </div>
              <span className="text-xl font-serif font-bold tracking-tight">
                GERALD<span className="text-gold">CEILING</span>
              </span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Premium ceiling installation and design services. We bring elegance and quality to every space we touch.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-gold transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Services</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Ceiling Installation</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Ceiling Repairs</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Decorative POP</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Gypsum Designs</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Custom Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-8">Newsletter</h4>
            <p className="text-stone-400 text-sm mb-6">Subscribe to get the latest design trends and offers.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2026 Gerald Ceiling. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
