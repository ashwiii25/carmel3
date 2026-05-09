"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse, Building2, Smile } from "lucide-react";

const features = [
  { icon: <HeartPulse className="w-6 h-6" />, title: "Patient-First Care", desc: "Every process is optimized for patient comfort and faster healing." },
  { icon: <Building2 className="w-6 h-6" />, title: "Modern Facilities", desc: "International standard infrastructure ensuring safety and hygiene." },
  { icon: <Smile className="w-6 h-6" />, title: "Compassionate Environment", desc: "A naturally uplifting, green environment that promotes mental well-being." },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "Uncompromised Safety", desc: "Strict adherence to global patient safety and infection control protocols." },
];

const galleryImages = [
  { url: "/carmel_dept/Intensive-Care-Units-580x360.webp", title: "Intensive Care Units" },
  { url: "/carmel_dept/Radiology-580x360.webp", title: "Advanced Imaging" },
  { url: "/carmel_dept/Physiotherapy-580x360.webp", title: "Physiotherapy & Rehab" }
];

export default function Experience() {
  return (
    <section className="section section-alt">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Sticky Text Side */}
          <div className="lg:sticky lg:top-32 h-fit">
            <span className="section-kicker">The Carmel Experience</span>
            <h2 className="section-title mt-4">
              Spaces that calm, staff that listen.
            </h2>
            <p className="section-lead mt-5">
              We design each step of care to reduce stress and improve clarity. From arrival guidance to discharge support, every detail is made to feel safe and human.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((item, idx) => (
                <div key={idx} className="soft-card p-5 flex flex-col gap-3">
                  <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center rounded-xl">
                    {item.icon}
                  </div>
                  <h4 className="font-semibold tracking-tight text-slate-900 text-lg">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scrolling Gallery Side */}
          <div className="flex flex-col gap-8 lg:py-12">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: "-50px" }}
                className="relative overflow-hidden aspect-[4/3] bg-white shadow-xl group border border-slate-200/60 rounded-3xl"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[10%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <span className="text-white font-medium text-xl">{img.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}