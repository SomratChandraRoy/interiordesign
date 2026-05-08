"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/link"; // We will use simple divs to represent images for this demo, or next/image with placeholders

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: "Banani Corporate", span: "md:col-span-8 aspect-[4/3]", speed: 1.1 },
  { id: 2, title: "Gulshan Penthouse", span: "md:col-span-4 aspect-square mt-0 md:mt-24", speed: 0.9 },
  { id: 3, title: "Dhanmondi Villa", span: "md:col-span-5 aspect-[3/4] mt-0 md:-mt-24", speed: 1.2 },
  { id: 4, title: "Baridhara Embassy", span: "md:col-span-7 aspect-video mt-0 md:mt-12", speed: 0.8 },
];

export default function FlagshipProjects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Image unmasking animation
    const images = gsap.utils.toArray<HTMLElement>(".project-image-container");
    
    images.forEach((imgContainer) => {
      const innerImg = imgContainer.querySelector(".project-image-inner");
      
      // Unmasking
      gsap.fromTo(imgContainer, 
        { clipPath: "inset(20% 20% 20% 20%)", scale: 0.9 },
        { 
          clipPath: "inset(0% 0% 0% 0%)", 
          scale: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imgContainer,
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
          }
        }
      );

      // Parallax inner
      if (innerImg) {
        gsap.to(innerImg, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: imgContainer,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-12 bg-[#121212] text-[#F9F9F7] relative">
      {/* Background Parallax Text */}
      <div 
        className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden"
        data-speed="0.2"
      >
        <h2 className="text-[20vw] font-serif whitespace-nowrap">FLAGSHIP</h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="font-serif text-4xl md:text-6xl mb-24">Flagship Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`${project.span} group block relative project-image-container overflow-hidden rounded-xl bg-gray-800`}
            >
              <div 
                className="project-image-inner absolute inset-0 -top-[20%] -bottom-[20%] bg-cover bg-center"
                style={{ 
                  backgroundColor: "#2a2a2a", 
                  backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.2%22/%3E%3C/svg%3E')"
                }}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <div className="absolute bottom-6 left-6 z-20">
                <h3 className="text-2xl font-serif text-white">{project.title}</h3>
                <p className="text-white/80 text-sm uppercase tracking-widest font-sans">Dhaka, Bangladesh</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
