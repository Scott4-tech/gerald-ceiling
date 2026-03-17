import React from 'react';
import { motion } from 'motion/react';
import { Layout, Wrench, Sparkles, PenTool } from 'lucide-react';

const services = [
  {
    title: 'Ceiling Installation',
    description: 'Professional installation of standard and modern ceilings with structural integrity.',
    icon: Layout,
  },
  {
    title: 'Ceiling Repairs',
    description: 'Expert restoration of damaged, sagging, or water-stained ceilings to original glory.',
    icon: Wrench,
  },
  {
    title: 'Modern Decorative',
    description: 'Exquisite POP and Gypsum designs that add character and depth to any room.',
    icon: Sparkles,
  },
  {
    title: 'Custom Designs',
    description: 'Bespoke ceiling solutions tailored to your specific architectural vision.',
    icon: PenTool,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            Our Premium Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-500"
          >
            From simple repairs to complex architectural masterpieces, we provide a full range of ceiling solutions for residential and commercial spaces.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-cream border border-stone-100 rounded-2xl hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                <service.icon size={28} className="text-gold group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
