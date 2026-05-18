"use client";

import { motion } from "framer-motion";
import { MapPin, Bed, Maximize } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Nirman The Skyline",
    location: "Worli, Mumbai",
    bhk: "3, 4 & 5 BHK",
    size: "1,500 - 3,200 sq.ft",
    price: "₹ 5.5 Cr Onwards",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Nirman Oasis",
    location: "Bandra West, Mumbai",
    bhk: "2 & 3 BHK",
    size: "950 - 1,400 sq.ft",
    price: "₹ 3.2 Cr Onwards",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Nirman Heights",
    location: "Andheri East, Mumbai",
    bhk: "1, 2 & 3 BHK",
    size: "650 - 1,200 sq.ft",
    price: "₹ 1.8 Cr Onwards",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-matte-black relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
            >
              Our Masterpieces
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-poppins font-bold text-4xl md:text-5xl"
            >
              Featured Projects
            </motion.h3>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white hover:text-luxury-gold flex items-center gap-2 border-b border-white hover:border-luxury-gold pb-1 transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
          >
            View All Projects
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] w-full rounded-2xl overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/20 to-transparent"></div>
                
                {/* Hover Reveal Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="w-full py-3 bg-luxury-gold text-matte-black font-semibold text-sm tracking-wide rounded-sm hover:bg-white transition-colors duration-300">
                    View Details
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-poppins font-bold text-2xl group-hover:text-luxury-gold transition-colors duration-300">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 text-white/60 mt-2 text-sm">
                    <MapPin size={16} className="text-luxury-gold" />
                    <span>{project.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-white/80 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2">
                    <Bed size={16} className="text-white/50" />
                    <span>{project.bhk}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize size={16} className="text-white/50" />
                    <span>{project.size}</span>
                  </div>
                </div>

                <p className="text-luxury-gold font-semibold text-lg">{project.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
