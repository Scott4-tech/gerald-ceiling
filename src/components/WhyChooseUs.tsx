import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, DollarSign, Zap, Award, Heart } from 'lucide-react';

const reasons = [
  {
    title: 'Professional Team',
    description: 'Our technicians are highly trained and certified experts.',
    icon: ShieldCheck,
  },
  {
    title: 'Affordable Pricing',
    description: 'Premium quality results at competitive market rates.',
    icon: DollarSign,
  },
  {
    title: 'Fast Delivery',
    description: 'We respect your time and complete projects on schedule.',
    icon: Zap,
  },
  {
    title: 'High-Quality Materials',
    description: 'We use only industry-leading, durable materials.',
    icon: Award,
  },
  {
    title: 'Customer Satisfaction',
    description: 'Your vision is our priority. We are not happy until you are.',
    icon: Heart,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Why Gerald Ceiling</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              The Standard of <br />
              <span className="italic text-gold">Excellence</span> in Ceilings
            </h2>
            <p className="text-stone-600 mb-12 leading-relaxed">
              Choosing the right partner for your ceiling project is crucial. We bring a combination of artistry, technical skill, and professional integrity to every job, ensuring your space looks stunning for years to come.
            </p>

            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-cream rounded-full flex items-center justify-center text-gold">
                    <reason.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl mb-1">{reason.title}</h4>
                    <p className="text-sm text-stone-500">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1620626011761-9963d7521576?auto=format&fit=crop&q=80&w=800"
                alt="Elegant Ceiling Craftsmanship"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold rounded-full flex flex-col items-center justify-center text-white p-6 text-center shadow-xl border-4 border-white">
              <span className="text-3xl font-serif font-bold">100%</span>
              <span className="text-[10px] uppercase tracking-widest font-bold">Satisfaction Guaranteed</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
