"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Activity, Globe, Users, CheckCircle2 } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={containerRef} className="section bg-white overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-[var(--soft-cyan)] rounded-full blur-3xl opacity-60 -z-10 translate-x-1/3 -translate-y-1/3"></div>
      
      <div className="container mx-auto px-4 lg:px-8 z-10 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image Reveal */}
          <div className="relative">
            <motion.div 
              style={{ opacity: yOpacity }}
              className="relative overflow-hidden h-[520px] lg:h-[680px] rounded-[2.5rem] shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--medical-blue)] to-transparent mix-blend-multiply opacity-40 z-10"></div>
              <motion.div style={{ y: yImage }} className="absolute inset-0 scale-110">
                <img 
                  src="/carmel_dept/Managing-Board-580x360.webp" 
                  alt="Carmel Hospital leadership"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <div className="absolute bottom-0 left-0 right-0 p-10 z-20 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent text-white">
                <p className="text-2xl font-semibold tracking-tight mb-2">Our Vision</p>
                <p className="text-white/90 leading-relaxed text-lg font-light">
                  To be a premier healthcare institution providing compassionate, holistic, and international-standard medical care.
                </p>
              </div>
            </motion.div>

            {/* Floating Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true, margin: "-100px" }}
              className="absolute -right-8 top-1/3 glass-card p-6 rounded-3xl border border-white max-w-[240px] shadow-2xl hidden md:block"
            >
              <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="font-semibold tracking-tight text-slate-900 mb-1">Compassion First</h4>
              <p className="text-sm text-slate-600 font-light">Healing powered by empathy and human connection.</p>
            </motion.div>
          </div>

          {/* Right Column: Storytelling */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <span className="section-kicker mb-4 block">About Carmel Hospital</span>
              <h2 className="section-title">
                A legacy of <span className="text-[var(--medical-blue)]">life & service</span>
              </h2>
              <p className="section-lead mt-5">
                Rooted in the values of Love, Service, Life, and Sacrifice, Carmel Hospital blends advanced clinical care with a deeply human approach.
              </p>
              <p className="section-lead mt-4">
                We focus on clear communication, continuity of care, and respectful healing environments for every family we serve.
              </p>
            </motion.div>

            {/* Grid Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {[
                { icon: <Activity className="w-6 h-6 text-emerald-600" />, title: "Holistic Care", desc: "Treating the mind, body, and spirit." },
                { icon: <Globe className="w-6 h-6 text-[var(--medical-blue)]" />, title: "Global Standards", desc: "Advanced protocols and technology." },
                { icon: <Users className="w-6 h-6 text-[var(--deep-teal)]" />, title: "Community Centered", desc: "Accessible healing for all." },
                { icon: <CheckCircle2 className="w-6 h-6 text-blue-600" />, title: "Affordable Quality", desc: "Premium care within reach." },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="soft-card p-5 flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center border border-slate-100">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-semibold mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}