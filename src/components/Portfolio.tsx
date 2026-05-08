import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  { id: 1, img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop", title: "Modern Living Room", type: "Interior Painting" },
  { id: 2, img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop", title: "Office Building", type: "Exterior Painting" },
  { id: 3, img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop", title: "Master Bedroom", type: "Accent Wall" },
  { id: 4, img: "https://images.unsplash.com/photo-1594921670977-94ad8fb012cd?q=80&w=2000&auto=format&fit=crop", title: "Restaurant Interior", type: "Commercial Painting" },
];

export default function Portfolio() {
  const containerRef = useRef<HTMLElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!scrollTrackRef.current) return;
      
      const tl = gsap.to(scrollTrackRef.current, {
        xPercent: -100 + (100 / projects.length),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: "+=2500",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full relative bg-warm-white flex items-center overflow-hidden py-24">
      <div className="relative z-30 w-full h-full flex flex-col justify-center overflow-hidden">
        <div className="absolute top-12 left-12 md:top-24 md:left-24 z-20">
          <h2 className="text-4xl md:text-7xl font-display italic text-matte-black mix-blend-overlay opacity-60">Our Projects</h2>
        </div>

        <div 
          ref={scrollTrackRef} 
          className="flex h-[70vh] w-[400vw] items-center pl-[20vw] gap-16 md:gap-32"
        >
          {projects.map((project, i) => (
            <div key={project.id} className="w-[80vw] md:w-[50vw] h-full flex flex-col justify-center shrink-0 group">
              <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-sm bg-light-gray">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="absolute inset-0 object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-90 sepia-[10%] contrast-110"
                />
                {/* Paint reveal mask effect placeholder */}
                <div className="absolute inset-0 bg-brand-clay mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-700" />
              </div>
              <div className="mt-8 flex justify-between items-end border-b border-matte-black/10 pb-4">
                <div>
                  <p className="text-brand-clay font-sans text-xs uppercase tracking-widest font-bold mb-2">
                    0{i+1} — {project.type}
                  </p>
                  <h3 className="text-3xl font-display">{project.title}</h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-matte-black/20 flex items-center justify-center rotate-[-45deg] group-hover:bg-matte-black group-hover:text-cream-bg transition-colors duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
