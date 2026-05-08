"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const processes = [
  { step: "01", title: "Discovery", desc: "Understanding the vision for your Gulshan or Banani estate." },
  { step: "02", title: "Concept", desc: "Crafting a tailored minimalist aesthetic with premium tactile materials." },
  { step: "03", title: "Procurement", desc: "Sourcing luxury elements globally to bring the concept to life." },
  { step: "04", title: "Execution", desc: "Flawless turnkey realization of your Dhaka interior space." },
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
        scrub: 1,
        snap: 1 / (sections.length - 1),
        end: () => "+=" + scrollRef.current!.offsetWidth,
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="h-screen w-full overflow-hidden bg-[#F9F9F7] text-[#121212] relative flex items-center">
      <div className="absolute top-12 left-6 md:left-12 z-10">
        <h2 className="font-serif text-4xl md:text-6xl">The Process</h2>
      </div>
      
      <div ref={scrollRef} className="flex w-[400vw] h-full items-center">
        {processes.map((process, i) => (
          <div key={i} className="process-step w-screen h-full flex flex-col justify-center px-6 md:px-24">
            <div className="max-w-2xl">
              <span className="text-[#8E795E] font-sans text-xl md:text-2xl mb-4 block tracking-widest">{process.step}</span>
              <h3 className="text-5xl md:text-7xl font-serif mb-8">{process.title}</h3>
              <p className="text-xl md:text-2xl font-sans text-gray-600 leading-relaxed">
                {process.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
