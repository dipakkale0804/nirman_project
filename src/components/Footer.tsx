"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-6 inline-flex">
              <div className="w-8 h-8 bg-luxury-gold flex items-center justify-center rounded-sm">
                <span className="text-black font-poppins font-bold text-lg">N</span>
              </div>
              <span className="font-poppins font-bold text-xl tracking-tight text-white">
                NIRMAN<span className="text-luxury-gold">.</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Building trust since 1980. We curate premium lifestyles through innovative architecture and uncompromising quality.
            </p>
            <div className="flex gap-4">
              {[
                { 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>, 
                  id: "fb" 
                }, 
                { 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>, 
                  id: "x" 
                }, 
                { 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>, 
                  id: "ig" 
                }, 
                { 
                  icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>, 
                  id: "in" 
                }
              ].map((item) => (
                <a key={item.id} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300">
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {["About Us", "Our Projects", "Sustainability", "Careers", "News & Media", "Contact Us"].map((link, i) => (
                <li key={i}>
                  <Link href="#" className="text-white/60 hover:text-luxury-gold text-sm transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-px bg-luxury-gold transition-all duration-300"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Featured Projects</h4>
            <ul className="space-y-4">
              {["Nirman The Skyline", "Nirman Oasis", "Nirman Heights", "Nirman Commercial"].map((link, i) => (
                <li key={i}>
                  <Link href="#" className="text-white/60 hover:text-luxury-gold text-sm transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-px bg-luxury-gold transition-all duration-300"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">
              Subscribe to get the latest updates on new project launches and exclusive offers.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-luxury-gold transition-colors duration-300 pr-12"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-luxury-gold rounded text-black flex items-center justify-center hover:bg-white transition-colors duration-300">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Nirman Group. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors duration-300">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white text-xs transition-colors duration-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
