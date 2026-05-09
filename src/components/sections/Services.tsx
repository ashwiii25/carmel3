"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, HeartPulse, Scan, Dna, ArrowRight, Microwave } from "lucide-react";

const services = [
  {
    title: "Diagnostic Imaging",
    desc: "State-of-the-art MRI, CT Scans, and Mammography ensuring absolute precision.",
    icon: <Scan className="w-8 h-8" />,
    image: "/carmel_dept/Radiology-580x360.webp",
    className: "relative overflow-hidden md:col-span-2 md:row-span-2 bg-gradient-to-br from-[var(--medical-blue)] to-[var(--deep-teal)] text-white",
    iconClass: "text-white bg-white/10",
    textClass: "text-white/80",
  },
  {
    title: "Laboratory Services",
    desc: "Comprehensive 24/7 pathology and laboratory diagnostics.",
    icon: <Dna className="w-8 h-8" />,
    className: "bg-white text-[var(--medical-blue)] border border-slate-200",
    iconClass: "text-[var(--medical-blue)] bg-blue-50",
    textClass: "text-slate-500",
  },
  {
    title: "ECG & Echo",
    desc: "Cardiac monitoring with Echo Cardiogram and Doppler Studies.",
    icon: <HeartPulse className="w-8 h-8" />,
    className: "bg-white text-slate-900 border border-slate-200",
    iconClass: "text-emerald-600 bg-emerald-50",
    textClass: "text-slate-500",
  },
  {
    title: "Endoscopy",
    desc: "Advanced Endoscopy and Colonoscopy procedures.",
    icon: <Microwave className="w-8 h-8" />,
    className: "bg-white text-slate-900 border border-slate-200",
    iconClass: "text-purple-600 bg-purple-100",
    textClass: "text-slate-500",
  },
  {
    title: "Primary Healthcare",
    desc: "Dedicated outpatient departments for all age groups.",
    icon: <Activity className="w-8 h-8" />,
    className: "bg-white text-slate-900 border border-slate-200",
    iconClass: "text-rose-500 bg-rose-100",
    textClass: "text-slate-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-kicker mb-4 block">Medical Facilities</span>
          <h2 className="section-title">Comprehensive services for every stage of care.</h2>
          <p className="section-lead mt-5 mx-auto">
            Accurate diagnostics, continuous monitoring, and coordinated specialty care in one place.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[240px]">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`rounded-3xl p-8 flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300 ${svc.className}`}
            >
              {svc.image && (
                <>
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-45 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--medical-blue)]/55 to-[var(--deep-teal)]/55 group-hover:opacity-0 transition-opacity duration-300"></div>
                </>
              )}
              <div className="flex justify-between items-start">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center relative z-10 ${svc.iconClass}`}>
                  {svc.icon}
                </div>
                <ArrowRight className={`w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 relative z-10 ${svc.textClass}`} />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">{svc.title}</h3>
                <p className={`line-clamp-2 ${svc.textClass}`}>{svc.desc}</p>
              </div>
            </motion.div>
          ))}
          
          
        </div>
      </div>
    </section>
  );
}