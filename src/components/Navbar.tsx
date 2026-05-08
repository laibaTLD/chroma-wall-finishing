import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import logo from "../public/images/logo.png";

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.5,
      }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 py-6 px-8 md:px-16 bg-white/70 backdrop-blur-md flex justify-between items-center border-b border-black/5"
    >
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="Chroma Wall Painting"
          className="h-20 w-auto object-contain"
        />
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex gap-12 font-sans font-medium text-sm tracking-widest uppercase text-black">
        <a
          href="#"
          className="hover:text-orange-500 transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
        >
          Approach
        </a>

        <a
          href="#"
          className="hover:text-orange-500 transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
        >
          Atelier
        </a>

        <a
          href="#"
          className="hover:text-orange-500 transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
        >
          Journal
        </a>
      </div>

      {/* CTA Button */}
      <button className="px-6 py-2.5 border border-black text-black font-sans font-medium text-sm tracking-widest uppercase hover:bg-black hover:text-white transition-all duration-300">
        Commission
      </button>
    </nav>
  );
}