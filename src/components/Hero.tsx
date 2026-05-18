"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, Users, Award } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const stats = [
    { icon: <Award size={24} className="text-luxury-gold" />, value: "40+", label: "Years Experience" },
    { icon: <Users size={24} className="text-luxury-gold" />, value: "10k+", label: "Happy Families" },
    { icon: <Building2 size={24} className="text-luxury-gold" />, value: "50+", label: "Projects Delivered" },
  ];

  return (
    <section className="relative h-screen w-full flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80"
          alt="Luxury Real Estate"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black/60 via-matte-black/40 to-matte-black"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-20">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
          >
            Redefining Luxury Living
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-poppins font-bold text-5xl md:text-7xl lg:text-8xl leading-tight mb-6"
          >
            Building Trust <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              Since 1980
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mb-10 font-light"
          >
            Experience the pinnacle of modern architecture and premium lifestyle. 
            We create spaces that inspire, comfort, and elevate your everyday life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="px-8 py-4 bg-luxury-gold text-matte-black font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300">
              Explore Projects
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 border border-white/30 backdrop-blur-sm text-white font-semibold tracking-wide hover:bg-white/10 transition-colors duration-300">
              Book Site Visit
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-0 left-0 right-0 z-20 hidden md:block"
      >
        <div className="container mx-auto px-6 md:px-12 translate-y-1/2">
          <div className="glassmorphism rounded-xl p-8 flex justify-between items-center max-w-5xl shadow-2xl">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="p-3 bg-matte-black rounded-lg">
                  {stat.icon}
                </div>
                <div>
                  <h3 className="font-poppins font-bold text-3xl">{stat.value}</h3>
                  <p className="text-white/60 text-sm tracking-wider uppercase">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
