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
    
    gsap.set(lines, { y: 100, opacity: 0, filter: "blur(10px)" });
    gsap.set(subheadRef.current, { y: 30, opacity: 0 });
    gsap.set(buttonRef.current, { y: 30, opacity: 0 });

    const tl = gsap.timeline({ delay: 0.5 });

    tl.to(lines, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.8,
      stagger: 0.2,
      ease: "power4.out",
    })
    .to(subheadRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    }, "-=1.2")
    .to(buttonRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    }, "-=1.2");
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-foreground">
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
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-background leading-tight max-w-5xl tracking-wide"
        >
          <span className="block overflow-hidden pb-2">
            <span className="reveal-line block">Design Your Dream Home.</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="reveal-line block text-accent italic">Feel The Luxury.</span>
          </span>
        </h1>
        
        <p 
          ref={subheadRef}
          className="mt-8 text-lg md:text-xl text-background/80 font-sans max-w-2xl font-light leading-relaxed"
        >
          We create beautiful, premium interiors for modern homes and offices in Dhaka. Simple, elegant, and made just for you.
        </p>

        <button 
          ref={buttonRef}
          className="mt-12 pointer-events-auto px-8 py-4 rounded-full border border-background/30 text-background hover:bg-background hover:text-foreground transition-all duration-500 tracking-widest uppercase text-sm font-sans"
        >
          View Our Work
        </button>
      </div>
      
      {/* Grain Overlay */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />
    </section>
  );
}
