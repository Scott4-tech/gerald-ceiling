import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'Gerald Ceiling transformed our living room. The gypsum design is absolutely stunning and the team was incredibly professional throughout the process.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Architect',
    content: 'As an architect, I have high standards. Gerald and his team delivered flawless execution on a very complex custom design. Highly recommended.',
    rating: 5,
  },
  {
    name: 'David Smith',
    role: 'Property Manager',
    content: 'Fast, reliable, and clean. They repaired multiple ceilings in our office complex with minimal disruption to our daily operations.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Interior Designer',
    content: 'The attention to detail is unmatched. They truly understand how to bring a vision to life. The POP work they did for my client was perfect.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm relative group hover:shadow-xl transition-shadow duration-500"
            >
              <Quote className="absolute top-8 right-8 text-gold/10 w-16 h-16" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="text-stone-600 text-lg italic mb-8 leading-relaxed relative z-10">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold font-serif font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">{t.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-stone-400 font-bold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
