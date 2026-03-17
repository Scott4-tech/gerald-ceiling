import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
                alt="Craftsmanship"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Gold Frame */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gold/30 rounded-2xl -z-0"></div>
            
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <div className="text-4xl font-serif font-bold text-gold mb-1">15+</div>
              <div className="text-xs uppercase tracking-widest font-bold text-stone-500">Years of Excellence</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Crafting Masterpieces <br />
              <span className="italic text-gold">Above Your Head</span>
            </h2>
            
            <div className="space-y-6 text-stone-600 leading-relaxed">
              <p>
                Gerald Ceiling has been at the forefront of interior innovation for over 15 years. We believe that a ceiling is more than just a structural necessity—it's a canvas for elegance and a statement of style.
              </p>
              <p>
                Our team of master craftsmen combines traditional techniques with modern technology to deliver results that are not only beautiful but built to last. We pride ourselves on our reliability, attention to detail, and commitment to customer satisfaction.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-serif text-xl mb-2">Quality Materials</h4>
                <p className="text-sm text-stone-500">We source only the finest gypsum, POP, and decorative elements.</p>
              </div>
              <div>
                <h4 className="font-serif text-xl mb-2">Expert Team</h4>
                <p className="text-sm text-stone-500">Certified professionals with decades of combined experience.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
