"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const processes = [
  { step: "01", title: "Empathy", desc: "We begin by understanding the soul of your space. It's not just about dimensions; it's about how you want to feel when you walk through the door of your Gulshan estate." },
  { step: "02", title: "Alchemy", desc: "We transform raw ideas into a tactile symphony. Blending imported marbles with indigenous Bangladeshi craftsmanship to create a narrative that is uniquely yours." },
  { step: "03", title: "Curation", desc: "Every piece is a protagonist. We source limited-edition furniture and bespoke art from around the globe, ensuring your environment is a masterpiece of curation." },
  { step: "04", title: "Realization", desc: "The silent execution. Our artisans and engineers bring the vision to life with zero compromise, delivering a turnkey sanctuary ready for your arrival." },
];

export default function ProcessScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!scrollRef.current || !containerRef.current) return;

    const sections = gsap.utils.toArray(".process-step");
    
    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1.2,
        snap: {
          snapTo: 1 / (sections.length - 1),
          duration: { min: 0.2, max: 0.8 },
          ease: "power2.inOut",
        },
        end: () => "+=" + scrollRef.current!.offsetWidth,
      }
    });

    // Add fade-in and subtle scale to elements inside each section
    sections.forEach((section: any) => {
      const content = section.querySelector('.process-content');
      gsap.from(content, {
        opacity: 0.2,
        scale: 0.95,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          containerAnimation: gsap.getById("processScroll"),
          start: "left center",
          toggleActions: "play reverse play reverse",
        }
      });
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="h-screen w-full overflow-hidden bg-[#EAE8E3] text-[#1A1A1A] relative flex items-center">
      <div className="absolute top-12 left-6 md:left-12 z-10 overflow-hidden">
        <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-[0.1em] text-[#1A1A1A]/20">The Process</h2>
      </div>
      
      <div ref={scrollRef} className="flex w-[400vw] h-full items-center">
        {processes.map((process, i) => (
          <div key={i} className="process-step w-screen h-full flex flex-col justify-center px-6 md:px-24">
            <div className="max-w-3xl process-content">
              <span className="text-[#8E795E] font-sans text-sm md:text-base mb-6 block tracking-[0.3em] font-semibold">PHASE {process.step}</span>
              <h3 className="text-6xl md:text-[6rem] font-serif mb-8 leading-[1.1] tracking-tight">{process.title}.</h3>
              <p className="text-xl md:text-3xl font-sans text-[#1A1A1A]/70 font-light leading-relaxed max-w-2xl">
                {process.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
