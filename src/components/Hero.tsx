import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subLineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      
      tl.fromTo(headlineRef.current?.children || [], 
        { y: 120, opacity: 0, rotateX: 20 }, 
        { y: 0, opacity: 1, rotateX: 0, duration: 1.8, stagger: 0.15, delay: 0.3 }
      )
      .fromTo(subLineRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=1.2"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100vh] flex items-center justify-center pt-24 overflow-hidden bg-cream-bg">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <p className="mb-8 text-brand-clay uppercase tracking-[0.3em] text-sm font-sans font-medium">Professional Wall Painting</p>
        <h1 
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[120px] xl:text-[140px] font-display font-medium tracking-tight leading-[0.95] flex flex-col"
          style={{ perspective: "1000px" }}
        >
          <span className="block transform-origin-bottom overflow-hidden pb-2"><span className="inline-block">Walls That</span></span>
          <span className="block transform-origin-bottom overflow-hidden pb-4"><span className="inline-block italic text-brand-terracotta">Inspire</span></span>
        </h1>
        
        <p 
          ref={subLineRef}
          className="mt-12 text-lg md:text-xl text-matte-black/60 max-w-2xl font-sans font-light tracking-wide leading-relaxed"
        >
          Transform your space with our premium wall painting services. From flawless color application to sophisticated decorative finishes, we bring expertise and precision to every wall.
        </p>
      </div>
      
      {/* Decorative handcrafted feel elements */}
      <div className="absolute bottom-10 left-10 text-xs font-sans tracking-widest uppercase text-matte-black/30 transform -rotate-90 origin-bottom-left">
        Est. 2012 — NY
      </div>
    </section>
  );
}
