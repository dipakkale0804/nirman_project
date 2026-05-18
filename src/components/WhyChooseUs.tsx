"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, Crown, Leaf } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={40} />,
      title: "Quality Construction",
      description: "Using world-class materials and advanced engineering techniques to ensure structural longevity and safety.",
    },
    {
      icon: <Clock size={40} />,
      title: "Timely Delivery",
      description: "A flawless track record of delivering projects on or before the promised possession dates.",
    },
    {
      icon: <Crown size={40} />,
      title: "Premium Amenities",
      description: "Curated lifestyle experiences with state-of-the-art clubhouses, smart homes, and luxury concierge services.",
    },
    {
      icon: <Leaf size={40} />,
      title: "Sustainable Living",
      description: "IGBC-certified green buildings focusing on energy efficiency, rainwater harvesting, and lush landscapes.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-deep-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-luxury-gold via-deep-navy to-deep-navy"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
          >
            The Nirman Advantage
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins font-bold text-4xl md:text-5xl mb-6"
          >
            Why Choose Us
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 text-lg"
          >
            With over 4 decades of excellence, we don&apos;t just build homes, we curate lifestyles. 
            Discover the pillars that make us the most trusted name in real estate.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glassmorphism rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-luxury-gold mb-8 group-hover:bg-luxury-gold group-hover:text-matte-black transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="font-poppins font-bold text-xl mb-4 group-hover:text-luxury-gold transition-colors duration-300">
                {feature.title}
              </h4>
              <p className="text-white/60 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
