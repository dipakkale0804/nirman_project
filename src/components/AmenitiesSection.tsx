"use client";

import { motion } from "framer-motion";
import { Dumbbell, Trees, ShieldAlert, Waves, Wifi, Gamepad2, Coffee, Video } from "lucide-react";

export default function AmenitiesSection() {
  const amenities = [
    { icon: <Dumbbell size={32} />, title: "World-Class Gym", colSpan: "md:col-span-2", bg: "bg-[#1a1a1a]" },
    { icon: <Waves size={32} />, title: "Infinity Pool", colSpan: "md:col-span-1", bg: "bg-deep-navy" },
    { icon: <Trees size={32} />, title: "Landscaped Gardens", colSpan: "md:col-span-1", bg: "bg-[#1a2f23]" },
    { icon: <ShieldAlert size={32} />, title: "24/7 Smart Security", colSpan: "md:col-span-2", bg: "bg-[#3a1c1c]" },
    { icon: <Wifi size={32} />, title: "High-Speed Wi-Fi Zone", colSpan: "md:col-span-1", bg: "bg-[#1c283a]" },
    { icon: <Coffee size={32} />, title: "Luxury Clubhouse", colSpan: "md:col-span-1", bg: "bg-[#3a301c]" },
    { icon: <Gamepad2 size={32} />, title: "Kids Play Area", colSpan: "md:col-span-1", bg: "bg-[#2d1c3a]" },
    { icon: <Video size={32} />, title: "Mini Theatre", colSpan: "md:col-span-2", bg: "bg-[#1a1a1a]" },
  ];

  return (
    <section id="amenities" className="py-24 md:py-32 bg-matte-black border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
          >
            Unmatched Lifestyle
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins font-bold text-4xl md:text-5xl"
          >
            Premium Amenities
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl p-8 flex flex-col justify-end relative overflow-hidden group ${amenity.colSpan} ${amenity.bg}`}
            >
              <div className="absolute top-0 right-0 p-8 text-white/10 group-hover:text-white/20 transition-colors duration-500 scale-[2] origin-top-right">
                {amenity.icon}
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-luxury-gold mb-4 group-hover:scale-110 transition-transform duration-300">
                  {amenity.icon}
                </div>
                <h4 className="font-poppins font-bold text-xl group-hover:text-luxury-gold transition-colors duration-300">
                  {amenity.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
