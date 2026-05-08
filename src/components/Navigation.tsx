"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 md:px-12 md:py-6 ${
        scrolled ? "py-4 md:py-4" : ""
      }`}
    >
      <div className={`mx-auto max-w-7xl flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${
        scrolled ? "liquid-glass shadow-lg" : "bg-transparent"
      }`}>
        <Link href="/" className="text-xl md:text-2xl font-serif tracking-widest uppercase">
          Studio
        </Link>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-sans font-medium">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <Link href="/portfolio" className="hover:text-accent transition-colors">Portfolio</Link>
          <Link href="/work" className="hover:text-accent transition-colors">The Work</Link>
          <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
        </nav>
        <button className="md:hidden uppercase text-sm tracking-widest">
          Menu
        </button>
      </div>
    </motion.header>
  );
}
