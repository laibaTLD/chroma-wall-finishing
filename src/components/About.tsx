import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImage from "../public/images/pexels-n-voitkevich-5641431.jpg";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Paint swipe reveal effect for image
      gsap.fromTo(imageRef.current,
        { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "center center",
            scrub: 1,
          }
        }
      );

      // Gentle Parallax effect on the image
      gsap.fromTo(imageInnerRef.current,
        { scale: 1.1, y: -20 },
        {
          scale: 1,
          y: 20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );

      // Text stagger reveal
      gsap.fromTo(textRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-40 w-full relative bg-warm-white">
      <div className="container mx-auto px-6 max-w-7xl relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="col-span-1 lg:col-span-6 relative lg:order-1 flex justify-center">
            {/* Paint splatter behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-brand-light-gray rounded-full opacity-30 blur-3xl -z-10 mix-blend-multiply" />
            
            <div 
              ref={imageRef} 
              className="w-3/4 max-w-sm aspect-[1/2] overflow-hidden rounded-none shadow-2xl relative -rotate-6 transform origin-center"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            >
              <img 
                ref={imageInnerRef}
                src={aboutImage} 
                alt="Professional wall painting" 
                className="w-full h-full object-cover grayscale-[30%] opacity-90 sepia-[10%] brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-10">
                <p className="text-xl font-display italic text-white/90">Professional wall painting finish</p>
              </div>
            </div>
          </div>

          <div ref={textRef} className="col-span-1 lg:col-span-6 flex flex-col gap-8 order-1 lg:order-2 lg:pl-12">
            <h2 className="text-sm font-sans font-bold tracking-[0.2em] text-brand-clay uppercase">Handcrafted Legacy</h2>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display italic text-matte-black mb-6">About Us</h2>
            <p className="text-lg text-matte-black/60 font-light font-sans leading-relaxed">
              Founded in 2012, our wall painting company brings professional expertise and artistic vision to every project. We specialize in residential and commercial painting services, delivering flawless results that transform spaces and exceed client expectations.
            </p>
            
            <div className="flex gap-16 mt-8 font-sans">
              <div>
                <p className="text-3xl font-light text-matte-black mb-2">15+</p>
                <p className="text-xs text-brand-clay uppercase tracking-widest font-semibold">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-light text-matte-black mb-2">500+</p>
                <p className="text-xs text-brand-clay uppercase tracking-widest font-semibold">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-light text-matte-black mb-2">12</p>
                <p className="text-xs text-brand-clay uppercase tracking-widest font-semibold">Professional Painters</p>
              </div>
            </div>
            
            <button className="mt-4 self-start text-sm uppercase tracking-widest font-semibold border-b border-matte-black pb-1 hover:text-brand-terracotta hover:border-brand-terracotta transition-colors">
              Read Our Story
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
