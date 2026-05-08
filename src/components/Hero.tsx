"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";

// Custom shader for the liquid silk effect
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Simple noise function
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 st = vUv;
    
    // Create wavy distortion based on time and mouse distance
    float dist = distance(st, uMouse);
    float wave = sin(st.y * 10.0 + uTime * 2.0 + dist * 5.0) * 0.05;
    vec2 distortedSt = st + vec2(wave, 0.0);
    
    // Base colors (Obsidian and Bone White hints)
    vec3 color1 = vec3(0.07, 0.07, 0.07); // #121212
    vec3 color2 = vec3(0.12, 0.11, 0.10); // Slightly lighter
    vec3 highlight = vec3(0.55, 0.47, 0.36); // #8E795E
    
    float mixRatio = sin(distortedSt.x * 5.0 + uTime) * 0.5 + 0.5;
    vec3 finalColor = mix(color1, color2, mixRatio);
    
    // Add subtle interactive highlight near the mouse
    float mouseGlow = exp(-dist * 3.0);
    finalColor += highlight * mouseGlow * 0.15;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const LiquidSilk = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [mouse] = useState(new THREE.Vector2(0.5, 0.5));
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.current.x = e.clientX / window.innerWidth;
      targetMouse.current.y = 1.0 - (e.clientY / window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Inertial lag for mouse
      mouse.lerp(targetMouse.current, 0.05);
      materialRef.current.uniforms.uMouse.value.copy(mouse);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;
    
    // Premium emotion trigger animation: slow, elegant, slight blur reveal
    const lines = gsap.utils.toArray<HTMLElement>(".reveal-line");
    
    gsap.set(lines, { y: 80, opacity: 0, filter: "blur(12px)", rotationX: -20 });
    gsap.set(subheadRef.current, { y: 40, opacity: 0, filter: "blur(8px)" });
    gsap.set(buttonRef.current, { y: 30, opacity: 0, scale: 0.95 });

    const tl = gsap.timeline({ delay: 0.4 });

    tl.to(lines, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      rotationX: 0,
      duration: 2.2,
      stagger: 0.3,
      ease: "power4.out",
    })
    .to(subheadRef.current, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 2,
      ease: "power3.out",
    }, "-=1.6")
    .to(buttonRef.current, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power3.out",
    }, "-=1.4");
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-foreground perspective-1000">
      {/* WebGL Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <LiquidSilk />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center pointer-events-none">
        <h1 
          ref={headlineRef} 
          className="font-serif text-5xl md:text-7xl lg:text-[7rem] text-background leading-[1.1] max-w-6xl tracking-tight"
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="block overflow-hidden pb-4">
            <span className="reveal-line block">Architecting Silence</span>
          </span>
          <span className="block overflow-hidden pb-4">
            <span className="reveal-line block text-accent italic font-light">&amp; Splendor.</span>
          </span>
        </h1>
        
        <p 
          ref={subheadRef}
          className="mt-10 text-lg md:text-xl text-background/70 font-sans max-w-2xl font-light leading-relaxed tracking-wide"
        >
          We sculpt space, light, and texture into visceral experiences. Exclusive interior design for the most discerning residences in Dhaka.
        </p>

        <button 
          ref={buttonRef}
          className="mt-16 pointer-events-auto group relative px-10 py-5 rounded-full border border-background/20 text-background overflow-hidden transition-all duration-700 tracking-[0.2em] uppercase text-xs font-sans hover:border-background/60"
        >
          <span className="relative z-10 transition-colors duration-500 group-hover:text-foreground">Experience Our Vision</span>
          <div className="absolute inset-0 bg-background translate-y-[100%] rounded-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]" />
        </button>
      </div>
      
      {/* Grain Overlay */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />
    </section>
  );
}
