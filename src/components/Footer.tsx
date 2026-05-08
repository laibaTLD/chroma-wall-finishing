import React from "react";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-warm-white pt-24 pb-12 border-t border-matte-black/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-20 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-4xl font-display font-medium mb-6 text-matte-black">Chroma Wall Painting</h3>
            <p className="text-matte-black/60 max-w-sm font-sans font-light leading-relaxed">
              Professional wall painting services for residential and commercial spaces. Transforming interiors and exteriors with quality craftsmanship and attention to detail.
            </p>
          </div>
          
          <div>
            <h4 className="font-sans font-bold text-matte-black mb-8 uppercase tracking-[0.2em] text-xs">Services</h4>
            <ul className="space-y-4 text-matte-black/60 font-sans font-light">
              <li className="hover:text-brand-clay transition-colors cursor-pointer">Interior Painting</li>
              <li className="hover:text-brand-clay transition-colors cursor-pointer">Exterior Painting</li>
              <li className="hover:text-brand-clay transition-colors cursor-pointer">Decorative Finishes</li>
              <li className="hover:text-brand-clay transition-colors cursor-pointer">Color Consultation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold text-matte-black mb-8 uppercase tracking-[0.2em] text-xs">Connect</h4>
            <ul className="space-y-4 text-matte-black/60 font-sans font-light">
              <li className="hover:text-brand-terracotta transition-colors cursor-pointer relative inline-block after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-brand-terracotta hover:after:w-full after:transition-all after:duration-300">Instagram</li>
              <li className="hover:text-brand-terracotta transition-colors cursor-pointer relative inline-block after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-brand-terracotta hover:after:w-full after:transition-all after:duration-300">Journal</li>
              <li className="hover:text-brand-terracotta transition-colors cursor-pointer relative inline-block after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-brand-terracotta hover:after:w-full after:transition-all after:duration-300">Contact Us</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-matte-black/10 pt-8 flex flex-col md:flex-row justify-between items-center text-matte-black/40 text-sm font-sans font-light">
          <p>&copy; {new Date().getFullYear()} Chroma Wall Painting. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0 uppercase tracking-widest text-xs font-semibold">
            <span className="hover:text-matte-black transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-matte-black transition-colors cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
