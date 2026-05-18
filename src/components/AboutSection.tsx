"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-soft-gray text-matte-black overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Composition */}
          <div className="w-full lg:w-1/2 relative h-[600px]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 left-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&q=80"
                alt="Luxury Interior"
                fill
                className="object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 right-0 w-3/5 h-2/5 rounded-2xl overflow-hidden shadow-2xl border-8 border-soft-gray"
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80"
                alt="Modern Architecture"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-luxury-gold text-matte-black w-32 h-32 rounded-full flex flex-col items-center justify-center text-center shadow-2xl border-4 border-soft-gray"
            >
              <span className="font-poppins font-bold text-3xl">40+</span>
              <span className="text-xs uppercase font-semibold tracking-wider">Years of<br/>Legacy</span>
            </motion.div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base font-bold"
            >
              About Nirman Group
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-poppins font-bold text-4xl md:text-5xl mb-8 leading-tight"
            >
              Crafting Icons <br />
              Shaping Skylines
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6 text-matte-black/70 text-lg mb-10"
            >
              <p>
                Founded in 1980, Nirman Group has been at the forefront of the real estate revolution in India. 
                We are driven by a singular vision: to transform the way people live by delivering spaces that blend 
                innovative architecture with uncompromising quality.
              </p>
              <p>
                Every project we undertake is a testament to our commitment to excellence. From meticulously planned 
                luxury residences to state-of-the-art commercial hubs, we ensure that every square foot we develop 
                adds value to your life.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-8"
            >
              <div>
                <h4 className="font-poppins font-bold text-3xl mb-1 text-deep-navy">15M+</h4>
                <p className="text-sm uppercase tracking-wider text-matte-black/60 font-semibold">Sq.Ft Developed</p>
              </div>
              <div className="w-px h-12 bg-matte-black/20"></div>
              <div>
                <h4 className="font-poppins font-bold text-3xl mb-1 text-deep-navy">100%</h4>
                <p className="text-sm uppercase tracking-wider text-matte-black/60 font-semibold">On-Time Delivery</p>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 text-deep-navy hover:text-luxury-gold font-bold uppercase tracking-widest text-sm flex items-center gap-2 group transition-colors duration-300"
            >
              Discover Our Story
              <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={18} />
            </motion.button>
          </div>
          
        </div>
      </div>
    </section>
  );
}
