import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background Image for Section */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920"
          alt="Contact Background"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Ready to Upgrade <br />
              <span className="italic text-gold">Your Ceiling?</span>
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Reach out directly to our team. We will get back to you within 24 hours with a free estimate and expert guidance for your project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-cream p-8 rounded-2xl border border-stone-100 flex flex-col items-center text-center group hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-gold shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-300 mb-6">
                <Mail size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">Email</h3>
              <p className="text-stone-500 text-sm mb-4">Reach out for innovative solutions</p>
              <a href="mailto:info@geraldceiling.com" className="text-gold font-bold text-sm uppercase tracking-widest hover:text-gold-dark transition-colors">Email us</a>
            </div>

            <div className="bg-cream p-8 rounded-2xl border border-stone-100 flex flex-col items-center text-center group hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-gold shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-300 mb-6">
                <Phone size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">Phone</h3>
              <p className="text-stone-500 text-sm mb-4">Connect with us for expert guidance</p>
              <a href="tel:+1234567890" className="text-gold font-bold text-sm uppercase tracking-widest hover:text-gold-dark transition-colors">Call us</a>
            </div>

            <div className="bg-cream p-8 rounded-2xl border border-stone-100 flex flex-col items-center text-center group hover:shadow-md transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-gold shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-300 mb-6">
                <MessageCircle size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">WhatsApp</h3>
              <p className="text-stone-500 text-sm mb-4">Get instant support and updates</p>
              <a href="https://wa.me/1234567890" className="text-gold font-bold text-sm uppercase tracking-widest hover:text-gold-dark transition-colors">Chat on WhatsApp</a>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 h-[400px] w-full rounded-3xl overflow-hidden shadow-inner bg-stone-100 relative">
           <div className="absolute inset-0 flex items-center justify-center text-stone-400 flex-col gap-4">
              <MapPin size={48} />
              <p className="font-serif text-xl">Interactive Map Integration</p>
              <p className="text-sm uppercase tracking-widest">123 Design Avenue, Interior City</p>
           </div>
           {/* In a real app, you'd embed a Google Map here */}
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1615873968403-89e068628265?auto=format&fit=crop&q=80&w=1920')] bg-cover opacity-40"></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
