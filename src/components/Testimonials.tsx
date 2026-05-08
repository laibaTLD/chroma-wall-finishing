import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer Martinez",
    role: "Homeowner",
    text: "The wall painting team transformed our living room completely. Professional, efficient, and the color matching was absolutely perfect."
  },
  {
    name: "David Chen",
    role: "Office Manager",
    text: "We hired them for our office renovation and couldn't be happier. Clean, professional work with minimal disruption to our business."
  },
  {
    name: "Amanda Foster",
    role: "Interior Designer",
    text: "Their attention to detail and color expertise helped bring my vision to life. The best wall painting service I've worked with."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 relative z-30 bg-warm-white bg-opacity-80 backdrop-blur-md overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col items-center mb-16">
          <p className="mb-4 text-brand-clay uppercase tracking-[0.2em] text-sm font-sans font-bold">Client Reviews</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-center tracking-tighter">
            What Our <span className="italic">Clients Say</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="paper-card p-8 flex flex-col gap-6 relative group hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
              {/* Paper texture overlay */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/rice-paper-2.png')] pointer-events-none mix-blend-multiply" />
              
              <div className="flex gap-1 text-brand-mustard">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              
              <p className="text-lg text-matte-black/80 leading-relaxed font-sans font-light flex-grow">
                "{t.text}"
              </p>
              
              <div className="mt-8 border-t border-matte-black/10 pt-8">
                <h4 className="font-display font-medium text-xl text-matte-black mb-1">{t.name}</h4>
                <p className="font-sans text-xs uppercase tracking-widest text-matte-black/40 font-bold">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
