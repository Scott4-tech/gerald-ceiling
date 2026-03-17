import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920"
          alt="Modern Ceiling Design"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Premium Craftsmanship
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif leading-[1.1] mb-6">
            Transform Your Space with <span className="italic">Elegant</span> Ceiling Designs
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed">
            Elevate your home or office with our high-quality, durable, and modern ceiling solutions. Precision in every detail.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="bg-gold text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 shadow-lg shadow-gold/20"
            >
              Get a Free Quote
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#portfolio"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              View Our Work
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-[10px] uppercase tracking-[0.5em] font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-gold to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
