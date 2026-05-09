"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const heroImages = [
  {
    src: "/carmel_dept/Intensive-Care-Units-580x360.webp",
    alt: "Carmel Hospital intensive care",
  },
  {
    src: "/carmel_dept/Radiology-580x360.webp",
    alt: "Carmel Hospital radiology",
  },
  {
    src: "/carmel_dept/General-Medicine-580x360.webp",
    alt: "Carmel Hospital general medicine",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    heroImages.forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="section section-soft overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[280px] h-[280px] bg-[var(--soft-cyan)] rounded-full blur-3xl opacity-70"></div>
        <div className="absolute -bottom-28 left-10 w-[260px] h-[260px] bg-emerald-50 rounded-full blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="section-kicker">Carmel Hospital</span>
              <span className="text-xs text-slate-400">Since 1900</span>
            </div>
            <h1 className="hero-title">
              Human care, delivered with
              <span className="text-[var(--medical-blue)]"> precision.</span>
            </h1>
            <p className="section-lead mt-5">
              From emergency response to long-term recovery, our teams focus on clear communication, comfort, and outcomes you can trust.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href="#doctors"
                className="bg-[var(--medical-blue)] text-white px-6 py-3 rounded-full font-semibold hover:bg-[var(--deep-teal)] transition-all shadow-lg shadow-blue-900/15 flex items-center gap-2"
              >
                Find a Doctor
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:1066"
                className="px-6 py-3 rounded-full border border-red-200 text-red-700 font-semibold hover:bg-red-50 transition-colors"
              >
                Call 1066
              </a>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              <div className="soft-card p-4">
                <p className="text-xs text-slate-500 uppercase tracking-widest">Emergency</p>
                <p className="text-lg font-semibold text-slate-900 mt-2">24/7 Ready</p>
              </div>
              <div className="soft-card p-4">
                <p className="text-xs text-slate-500 uppercase tracking-widest">OPD Hours</p>
                <p className="text-lg font-semibold text-slate-900 mt-2">8 AM - 8 PM</p>
              </div>
              <div className="soft-card p-4">
                <p className="text-xs text-slate-500 uppercase tracking-widest">Location</p>
                <p className="text-lg font-semibold text-slate-900 mt-2">Aluva, Kerala</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="relative"
          >
            <div className="surface-card overflow-hidden relative h-[420px] sm:h-[520px] lg:h-[560px]">
              {heroImages.map((image, index) => (
                <motion.img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{
                    opacity: index === activeIndex ? 1 : 0,
                    scale: index === activeIndex ? 1 : 1.01,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </div>
            <div className="absolute -bottom-6 left-6 right-6 bg-white/90 border border-white/70 backdrop-blur-xl rounded-2xl p-4 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Trusted Care</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">50+ Specialities</p>
                </div>
                <div className="h-8 w-px bg-slate-200"></div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Experts</p>
                  <p className="text-lg font-semibold text-slate-900 mt-1">300+ Clinicians</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}