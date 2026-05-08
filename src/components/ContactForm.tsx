import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const formRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      
      // Animate in
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
      
      gsap.fromTo(contentRef.current,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)", delay: 0.1 }
      );
    } else {
      // Restore body scroll
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    // Animate out
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: onClose
    });
    
    gsap.to(contentRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 20,
      duration: 0.3,
      ease: "power2.in"
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted');
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div 
        ref={contentRef}
        className="bg-warm-white rounded-lg shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-4xl font-display italic text-matte-black mb-2">
                Begin the Dialogue
              </h2>
              <p className="text-matte-black/60 font-sans">
                Let us transform your vision into a tactile reality.
              </p>
            </div>
            <button
              onClick={handleClose}
              className="text-matte-black/40 hover:text-matte-black transition-colors text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans font-medium text-matte-black mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-brand-clay/20 focus:border-brand-clay focus:outline-none transition-colors bg-white/50 backdrop-blur-sm text-matte-black placeholder:text-matte-black/40 text-sm"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-matte-black mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-3 py-2 border border-brand-clay/20 focus:border-brand-clay focus:outline-none transition-colors bg-white/50 backdrop-blur-sm text-matte-black placeholder:text-matte-black/40 text-sm"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans font-medium text-matte-black mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-brand-clay/20 focus:border-brand-clay focus:outline-none transition-colors bg-white/50 backdrop-blur-sm text-matte-black placeholder:text-matte-black/40 text-sm"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-xs font-sans font-medium text-matte-black mb-1">
                  Project Type
                </label>
                <select
                  className="w-full px-3 py-2 border border-brand-clay/20 focus:border-brand-clay focus:outline-none transition-colors bg-white/50 backdrop-blur-sm text-matte-black text-sm"
                >
                  <option value="">Select a service</option>
                  <option value="venetian">Venetian Plaster</option>
                  <option value="decorative">Decorative Finishes</option>
                  <option value="metallic">Metallic Coatings</option>
                  <option value="concrete">Concrete Effects</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-sans font-medium text-matte-black mb-1">
                Project Details *
              </label>
              <textarea
                required
                rows={3}
                className="w-full px-3 py-2 border border-brand-clay/20 focus:border-brand-clay focus:outline-none transition-colors bg-white/50 backdrop-blur-sm text-matte-black placeholder:text-matte-black/40 resize-none text-sm"
                placeholder="Tell us about your project vision..."
              />
            </div>

            <div className="flex gap-4 pt-3">
              <button
                type="submit"
                className="px-6 py-3 bg-matte-black text-cream-bg font-sans font-medium text-sm tracking-widest uppercase hover:bg-brand-terracotta transition-all duration-500 rounded-none"
              >
                Send Message
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 border border-matte-black/20 text-matte-black font-sans font-medium text-sm tracking-widest uppercase hover:bg-matte-black/10 transition-all duration-500 rounded-none"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
