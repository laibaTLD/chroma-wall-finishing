import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  { num: "01", title: "Color Consultation", desc: "Helping you choose the perfect paint colors and finishes that complement your space and style." },
  { num: "02", title: "Surface Preparation", desc: "Thorough cleaning, patching, and priming to ensure optimal paint adhesion and long-lasting results." },
  { num: "03", title: "Professional Painting", desc: "Expert application using premium paints and techniques for smooth, even coverage and clean lines." },
  { num: "04", title: "Final Inspection", desc: "Detailed quality check and touch-ups to ensure every wall meets our high standards." },
];

export default function Process() {
  const containerRef = useRef<HTMLElement>(null);
  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the left column while the right column scrolls
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: leftColRef.current,
      });

      // Animate each step as it comes into view (ink/reveal effect)
      const stepElements = stepsContainerRef.current?.children;
      if (stepElements) {
        gsap.utils.toArray(stepElements).forEach((step: any, i) => {
          gsap.fromTo(step, 
            { opacity: 0.1, y: 30, filter: "blur(4px)" },
            {
              opacity: 1, 
              y: 0,
              filter: "blur(0px)",
              duration: 0.8,
              scrollTrigger: {
                trigger: step,
                start: "top 70%",
                end: "top 40%",
                scrub: 1,
              }
            }
          );
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-cream-bg pt-32 pb-48 border-t border-matte-black/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div ref={leftColRef} className="min-h-screen flex flex-col justify-center pb-32 pr-12">
            <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-brand-clay uppercase mb-6">Painting Process</h2>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-matte-black">
              Professional <br />
              <span className="italic">Excellence.</span>
            </h3>
            <p className="mt-8 text-xl text-matte-black/60 font-sans font-light leading-relaxed max-w-md">
              From color selection to final inspection, we follow a systematic approach to deliver exceptional wall painting results that exceed expectations.
            </p>
          </div>

          <div ref={stepsContainerRef} className="flex flex-col gap-32 pt-[40vh] pb-[40vh]">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col gap-4 relative group">
                {/* Decorative paint streak */}
                <div className="absolute -left-12 top-0 bottom-0 w-px bg-matte-black/10">
                  <div className="absolute top-0 left-0 w-[3px] h-0 bg-brand-terracotta transition-all duration-700 group-hover:h-full -translate-x-[1px]" />
                </div>
                
                <div className="text-sm font-sans font-bold text-brand-clay tracking-widest uppercase">
                  Phase {step.num}
                </div>
                <h4 className="text-4xl font-display text-matte-black">{step.title}</h4>
                <p className="text-lg text-matte-black/60 font-sans font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
