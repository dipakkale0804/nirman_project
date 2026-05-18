"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-deep-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-luxury-gold via-deep-navy to-deep-navy"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="w-full lg:w-5/12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base font-bold"
            >
              Get In Touch
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-poppins font-bold text-4xl md:text-5xl mb-8"
            >
              Start Your Journey With Us
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/70 mb-12 text-lg"
            >
              Connect with our property experts to find the perfect home that matches your lifestyle and aspirations.
            </motion.p>

            <div className="space-y-8">
              {[
                { icon: <Phone size={24} />, title: "Call Us", detail: "+91 98765 43210" },
                { icon: <Mail size={24} />, title: "Email Us", detail: "sales@nirmangroup.com" },
                { icon: <MapPin size={24} />, title: "Visit Us", detail: "Nirman House, Worli, Mumbai 400018" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-matte-black transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-wider mb-1">{item.title}</p>
                    <p className="font-poppins font-semibold text-lg">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-7/12"
          >
            <div className="glassmorphism rounded-2xl p-8 md:p-12 shadow-2xl relative">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/20 blur-[60px] rounded-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full"></div>
              
              <h4 className="font-poppins font-bold text-2xl mb-8 relative z-10">Enquire Now</h4>
              
              <form className="relative z-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/60 font-semibold">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors duration-300" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/60 font-semibold">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors duration-300" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/60 font-semibold">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors duration-300" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/60 font-semibold">Interested Project</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors duration-300 appearance-none">
                    <option value="" className="bg-matte-black">Select a project</option>
                    <option value="skyline" className="bg-matte-black">Nirman The Skyline</option>
                    <option value="oasis" className="bg-matte-black">Nirman Oasis</option>
                    <option value="heights" className="bg-matte-black">Nirman Heights</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/60 font-semibold">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-luxury-gold transition-colors duration-300 resize-none" placeholder="Tell us about your requirements..."></textarea>
                </div>

                <button type="button" className="w-full py-4 bg-luxury-gold text-matte-black font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-lg hover:bg-white transition-colors duration-300 mt-4">
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
