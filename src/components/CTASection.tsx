import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1920"
          alt="CTA Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
            Ready to Upgrade <br />
            <span className="italic text-gold">Your Ceiling?</span>
          </h2>
          <p className="text-white/70 text-lg mb-12 max-w-xl mx-auto">
            Join hundreds of satisfied clients who have transformed their spaces with our premium ceiling solutions.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="inline-flex items-center gap-3 bg-gold text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm shadow-2xl shadow-gold/30"
          >
            Request a Quote Today
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
