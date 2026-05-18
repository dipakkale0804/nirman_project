"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh & Priya Sharma",
      project: "Nirman The Skyline",
      text: "The attention to detail and the quality of construction is truly unmatched. Living here feels like a daily vacation. Nirman Group delivered exactly what they promised.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
    },
    {
      id: 2,
      name: "Vikram Desai",
      project: "Nirman Oasis",
      text: "From the initial booking to the final possession, the entire process was seamless and transparent. The amenities are world-class, and the community is fantastic.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    },
    {
      id: 3,
      name: "Ananya Patel",
      project: "Nirman Heights",
      text: "As a first-time homebuyer, I was nervous, but the Nirman sales team made it so easy. The build quality and the smart home features are exactly what a modern family needs.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-soft-gray text-matte-black relative overflow-hidden">
      {/* Decorative Quote Icon */}
      <div className="absolute top-10 left-10 text-matte-black/5 scale-[4]">
        <Quote size={120} />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-luxury-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm md:text-base font-bold"
          >
            Client Stories
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins font-bold text-4xl md:text-5xl"
          >
            Words of Trust
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 relative group"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-luxury-gold fill-luxury-gold" />
                ))}
              </div>
              
              <p className="text-matte-black/70 italic mb-8 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-14 h-14 relative rounded-full overflow-hidden border-2 border-luxury-gold">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-matte-black/60 font-semibold">{testimonial.project}</p>
                </div>
              </div>

              {/* Hover gradient effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-luxury-gold/30 transition-colors duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
