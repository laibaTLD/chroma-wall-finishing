import React, { useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrthographicCamera, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function PaintBrush() {
  const scrollGroupRef = useRef<THREE.Group>(null);

  // Animate brush movement mapped strictly to scroll
  useEffect(() => {
    if (!scrollGroupRef.current) return;

    // We map the timeline to body scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrub
      }
    });

    // Hero -> About
    // We use fromTo for the first animation step to ensure no jumps when ScrollTrigger initializes
    tl.fromTo(scrollGroupRef.current.position,
      { x: 3, y: -1.5, z: 2 },
      { x: -3.5, y: -1, z: -1, ease: "power1.inOut" }
    )
    .fromTo(scrollGroupRef.current.rotation,
      { x: -Math.PI / 6, y: 0, z: -Math.PI / 4 },
      { x: Math.PI / 6, y: 0, z: Math.PI / 12, ease: "power1.inOut" },
      "<"
    )

    // Section: Services
    tl.to(scrollGroupRef.current.position, { x: 3.5, y: 0, z: 1, ease: "power1.inOut" })
      .to(scrollGroupRef.current.rotation, { z: -Math.PI / 8, x: -Math.PI / 12, y: -Math.PI / 6, ease: "power1.inOut" }, "<")

    // Section: Portfolio
    tl.to(scrollGroupRef.current.position, { x: -3, y: 1, z: 0, ease: "power1.inOut" })
      .to(scrollGroupRef.current.rotation, { z: Math.PI / 6, x: Math.PI / 8, y: Math.PI / 12, ease: "power1.inOut" }, "<")

    // Section: Process
    tl.to(scrollGroupRef.current.position, { x: 2.5, y: -1, z: 1, ease: "power1.inOut" })
      .to(scrollGroupRef.current.rotation, { z: -Math.PI / 12, x: -Math.PI / 8, y: Math.PI / 8, ease: "power1.inOut" }, "<")

    // Section: Testimonials & CTA
    // Move it high up, preparing for the drop
    tl.to(scrollGroupRef.current.position, { x: 0, y: 2.5, z: 2, ease: "power1.inOut" })
      .to(scrollGroupRef.current.rotation, { z: Math.PI / 4, x: Math.PI / 6, y: -Math.PI / 6, ease: "power1.inOut" }, "<")

    // Section: Footer (The Drop and Bounce)
    // y = -1.8 keeps it nicely visible in the footer without falling out of the view
    tl.to(scrollGroupRef.current.position, { 
      x: 0,
      y: -1.8,
      z: 2, // bring closer so it overlays text nicely
      ease: "bounce.out", 
      duration: 2 
    })
      .to(scrollGroupRef.current.rotation, { 
        x: -Math.PI / 2.5, // Hitting flatly
        y: 0, 
        z: Math.PI / 2, 
        ease: "power2.inOut",
        duration: 2
      }, "<");

  }, []);

  return (
    <group ref={scrollGroupRef} position={[3, -1.5, 2]} rotation={[-Math.PI / 6, 0, -Math.PI / 4]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2} floatingRange={[-0.1, 0.1]}>
        
        {/* Brush Handle (Wood) */}
        <mesh position={[0, 1.7, 0]} scale={[1, 1, 0.5]}>
          <cylinderGeometry args={[0.35, 0.6, 2.5, 32]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.9} />
        </mesh>
        
        {/* Ferrule (Metal Base) */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[1.4, 0.6, 0.4]} />
          <meshStandardMaterial color="#7A8088" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Bristles */}
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[1.3, 1.8, 0.3]} />
          <meshStandardMaterial color="#BCA98F" roughness={0.9} />
        </mesh>

        {/* Paint on the tip */}
        <mesh position={[0, -1.6, 0]}>
          <boxGeometry args={[1.35, 0.4, 0.35]} />
          <meshPhysicalMaterial color="#C03A2B" roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.2} />
        </mesh>

      </Float>
    </group>
  );
}

// Procedural Paint Plane to simulate brush strokes revealing content
function PaintCanvas() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  return (
    <mesh ref={meshRef} position={[0, 0, -5]} scale={[20, 20, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial color="#FCFAFA" roughness={0.9} transparent opacity={0} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} color="#FFFBF0" />
      <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#FFDAB9" />
      
      <PaintBrush />
      <PaintCanvas />

      <Environment preset="apartment" />
      <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.2} far={10} color="#000000" />
    </>
  );
}

export default function Canvas3D() {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none opacity-95 mix-blend-multiply">
      <Canvas shadows dpr={[1, 2]}>
        {/* Orthographic is often better for editorial/UI integration to prevent extreme perspective distortion */}
        <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={120} />
        <Scene />
      </Canvas>
    </div>
  );
}
