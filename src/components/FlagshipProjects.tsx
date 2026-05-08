"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// We will use simple divs to represent images for this demo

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
        { clipPath: "inset(15% 15% 15% 15%)", scale: 0.95, filter: "brightness(0.7)" },
        { 
          clipPath: "inset(0% 0% 0% 0%)", 
          scale: 1,
          filter: "brightness(1)",
          ease: "power3.out",
          scrollTrigger: {
            trigger: imgContainer,
            start: "top 85%",
            end: "top 40%",
            scrub: 1.5,
          }
        }
      );

      // Parallax inner
      if (innerImg) {
        gsap.to(innerImg, {
          yPercent: 15,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: imgContainer,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2
          }
        });
      }
    });

    // Background Text Parallax
    gsap.to(".bg-parallax-text", {
      xPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-40 px-6 md:px-12 bg-[#0C0C0C] text-[#F9F9F7] relative overflow-hidden">
      {/* Background Parallax Text */}
      <div 
        className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none"
      >
        <h2 className="bg-parallax-text text-[24vw] font-serif whitespace-nowrap tracking-tighter">MASTERPIECES</h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-32">
          <div className="max-w-xl">
            <p className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-6">Curated Portfolio</p>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.1]">Flagship<br/>Residences.</h2>
          </div>
          <p className="text-[#F9F9F7]/60 max-w-sm font-light mt-8 md:mt-0 text-lg">
            A testament to our unwavering commitment to perfection. Each project is a symphony of rare materials and emotional resonance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`${project.span} group block relative project-image-container overflow-hidden bg-[#1A1A1A] cursor-pointer`}
            >
              <div 
                className="project-image-inner absolute inset-0 -top-[15%] -bottom-[15%] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ 
                  backgroundColor: "#2a2a2a", 
                  backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.15%22/%3E%3C/svg%3E')"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700 z-10" />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]">
                <div className="overflow-hidden mb-2">
                  <h3 className="text-3xl md:text-4xl font-serif text-white translate-y-[120%] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]">{project.title}</h3>
                </div>
                <div className="overflow-hidden flex items-center justify-between">
                  <p className="text-white/70 text-xs uppercase tracking-[0.2em] font-sans translate-y-[120%] group-hover:translate-y-0 transition-transform duration-700 delay-100 ease-[cubic-bezier(0.19,1,0.22,1)]">Dhaka, Bangladesh</p>
                  
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-200">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
