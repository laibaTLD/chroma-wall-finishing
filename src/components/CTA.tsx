import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CTAProps {
  onContactClick: () => void;
}

export default function CTA({ onContactClick }: CTAProps) {
  const ctaRef = useRef<HTMLElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a giant paint swipe that reveals the CTA
      gsap.fromTo(swipeRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "power3.inOut",
          transformOrigin: "bottom center",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 70%",
            end: "center center",
            scrub: 1,
          }
        }
      );

      gsap.fromTo(contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 50%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ctaRef} className="py-32 lg:py-48 relative flex items-center justify-center overflow-hidden bg-cream-bg">
      {/* Giant Paint Swipe Background Reveal */}
      <div 
        ref={swipeRef}
        className="absolute inset-0 bg-brand-terracotta mix-blend-overlay opacity-10"
      />
      <div 
        className="absolute inset-0 bg-gradient-to-t from-brand-clay/10 to-transparent pointer-events-none"
      />
      
      <div ref={contentRef} className="container mx-auto px-6 text-center relative z-20 max-w-4xl">
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display mb-8 leading-tight text-matte-black">
          Transform Your <br />
          <span className="italic text-brand-clay">Walls Today</span>
        </h2>
        <p className="text-xl text-matte-black/60 mb-12 font-sans font-light max-w-2xl mx-auto">
          Ready to refresh your space with professional wall painting? Contact us for a free consultation and estimate.
        </p>
        
        <button 
          onClick={onContactClick}
          className="px-12 py-5 bg-matte-black text-cream-bg font-sans font-medium text-sm tracking-widest uppercase hover:bg-brand-terracotta hover:text-white transition-all duration-500 rounded-none transform hover:scale-[1.02] relative z-30"
        >
          Begin the Dialogue
        </button>
      </div>
    </section>
  );
}
