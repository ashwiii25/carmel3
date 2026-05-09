"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";

const stats = [
  { value: "100+", label: "Years of Trust" },
  { value: "1M+", label: "Lives Touched" },
  { value: "50+", label: "Specialities" },
  { value: "24/7", label: "Uninterrupted Care" },
];

export default function Accreditations() {
  return (
    <section className="section section-soft border-y border-slate-200/60 overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--soft-cyan)] to-transparent opacity-40"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12">
          
          <div className="text-center lg:text-left max-w-xl">
            <span className="section-kicker mb-4 block">Quality & Trust</span>
            <h2 className="section-title">
              Committed to the highest standards of care.
            </h2>
            <p className="section-lead mt-5">
              Recognized for clinical outcomes, ethical practice, and steady investment in patient safety and infection control.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <div className="bg-white border border-emerald-100 shadow-sm px-6 py-3 rounded-full flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span className="font-bold text-slate-800">NABH Accredited</span>
              </div>
              <div className="bg-white border border-[var(--soft-cyan)] shadow-sm px-6 py-3 rounded-full flex items-center gap-3">
                <Award className="w-5 h-5 text-[var(--medical-blue)]" />
                <span className="font-bold text-slate-800">ISO Certified</span>
              </div>
            </div>
          </div>

          {/* Trust Counters */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full lg:w-auto">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="surface-card p-6 lg:p-8 text-center"
              >
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-slate-500 font-medium text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}