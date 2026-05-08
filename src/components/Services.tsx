import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "Interior Painting",
      desc: "Professional interior wall painting with premium quality paints. Perfect color matching and flawless application for living spaces, bedrooms, and offices.",
      color: "bg-[#F4E3D7]",
      accent: "text-brand-clay"
    },
    {
      title: "Exterior Painting",
      desc: "Durable exterior wall painting solutions that withstand weather elements. Protect and beautify your home's exterior with weather-resistant coatings.",
      color: "bg-[#E6EBE0]",
      accent: "text-brand-sage"
    },
    {
      title: "Decorative Finishes",
      desc: "Specialized decorative wall painting techniques including textured finishes, faux effects, and artistic applications for unique interior designs.",
      color: "bg-[#EAE4DC]",
      accent: "text-[#8C837C]"
    }
  ];

  return (
    <section ref={containerRef} className="py-24 lg:py-32 relative z-10 bg-cream-bg">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display italic text-matte-black mb-6">Wall Painting Services</h2>
            <p className="text-lg text-matte-black/60 font-light font-sans">
              Comprehensive wall painting solutions for residential and commercial spaces. Our experienced painters deliver exceptional results with attention to detail and quality craftsmanship.
            </p>
          </div>
          <button className="text-sm font-sans uppercase tracking-widest font-semibold border-b border-matte-black pb-1 shrink-0 hover:text-brand-terracotta hover:border-brand-terracotta transition-colors">
            View All Services
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((svc, i) => (
            <div 
              key={i} 
              ref={el => { cardsRef.current[i] = el; }}
              className="paper-card group cursor-pointer"
            >
              <div className={`w-full h-48 ${svc.color} relative overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03] origin-bottom`}>
                {/* Abstract paint swirl SVG */}
                <div className="absolute inset-0 opacity-40 mix-blend-multiply">
                   <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                     <path d="M0,50 Q25,20 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor" className={`text-black/5 ${i % 2 === 0 ? 'scale-y-[-1]' : ''}`} />
                   </svg>
                </div>
              </div>
              <div className="p-10 bg-warm-white h-full">
                <h3 className="text-2xl font-display mb-4">{svc.title}</h3>
                <p className="text-matte-black/60 leading-relaxed font-sans font-light text-sm mb-6">
                  {svc.desc}
                </p>
                <div className={`${svc.accent} font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-2 group-hover:gap-4 transition-all duration-300`}>
                  Explore <span className="text-lg leading-none">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
