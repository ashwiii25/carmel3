"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  Brain,
  Stethoscope,
  Activity,
  ArrowRight,
  Syringe,
  Microscope,
  Pill,
  ShieldAlert,
} from "lucide-react";

// Carmel specialities sample data
const departments = [
  { id: "cardio", name: "Cardiology", icon: <HeartPulse className="w-8 h-8" />, desc: "Comprehensive cardiac care including diagnostics and interventions.", category: "speciality" },
  { id: "derma", name: "Dermatology", icon: <Activity className="w-8 h-8" />, desc: "Advanced treatments for skin, hair, and nail conditions.", category: "speciality" },
  { id: "psych", name: "Psychiatry", icon: <Brain className="w-8 h-8" />, desc: "Mental health support and compassionate psychological care.", category: "speciality" },
  { id: "nephro", name: "Nephrology & Dialysis", icon: <Stethoscope className="w-8 h-8" />, desc: "Expert care for kidney diseases and advanced dialysis facilities.", category: "speciality" },
  { id: "emergency", name: "Emergency Medicine", icon: <ShieldAlert className="w-8 h-8" />, desc: "24/7 rapid response and trauma care readiness.", category: "emergency" },
  { id: "surgery", name: "General Surgery", icon: <Syringe className="w-8 h-8" />, desc: "State-of-the-art surgical procedures and post-op care.", category: "speciality" },
  { id: "radio", name: "Radiology", icon: <Microscope className="w-8 h-8" />, desc: "Precise imaging and advanced diagnostic protocols.", category: "diagnostic" },
  { id: "blood", name: "Blood Bank", icon: <Activity className="w-8 h-8" />, desc: "Round-the-clock transfusion services and blood supplies.", category: "diagnostic" },
  { id: "pharmacy", name: "Pharmacy", icon: <Pill className="w-8 h-8" />, desc: "24/7 access to authentic medications and medical supplies.", category: "diagnostic" },
];

export default function Departments() {
  const [filter, setFilter] = useState("all");

  const filteredDepts = filter === "all" 
    ? departments 
    : departments.filter(d => d.category === filter);

  return (
    <section id="departments" className="section section-alt">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="section-kicker mb-4 block">Centres of Excellence</span>
            <h2 className="section-title">Advanced medical specialties.</h2>
            <p className="section-lead mt-5">
              Clear pathways to the right department, with coordinated care across diagnostics, surgery, and recovery.
            </p>
          </div>
          
          <div className="flex bg-white p-1 rounded-full shadow-sm border border-slate-200 self-start md:self-auto">
            {["all", "speciality", "diagnostic", "emergency"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                  filter === f 
                    ? "bg-[var(--medical-blue)] text-white shadow-md" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredDepts.map((dept, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={dept.id}
                className="group relative surface-card p-7 lg:p-8 hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Hover gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--medical-blue)] to-[var(--deep-teal)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[var(--medical-blue)] group-hover:bg-white/20 group-hover:text-white flex items-center justify-center mb-6 transition-colors duration-500">
                    {dept.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-3 transition-colors duration-500">
                    {dept.name}
                  </h3>
                  
                  <p className="text-slate-600 group-hover:text-white/80 mb-8 transition-colors duration-500 leading-relaxed min-h-[4rem]">
                    {dept.desc}
                  </p>
                  
                  <button className="flex items-center gap-2 text-[var(--medical-blue)] font-medium group-hover:text-white transition-colors duration-500">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-8 py-4 rounded-full font-medium transition-all shadow-sm">
            View All Departments
          </button>
        </div>

      </div>
    </section>
  );
}