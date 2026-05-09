"use client";

import React from "react";
import { motion } from "framer-motion";
import { PhoneCall, Activity, ArrowRight, Ambulance } from "lucide-react";

export default function Emergency() {
  return (
    <section id="emergency" className="section relative bg-[#0b1b24] overflow-hidden">
      {/* Background Pulse Effect */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-red-600/80 rounded-full blur-[130px] pointer-events-none"
      ></motion.div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 text-red-400 font-bold text-sm mb-6 border border-red-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              24/7 Emergency Support
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-semibold text-white leading-tight mb-6">
              Immediate care when you
              <span className="text-red-400"> need it most</span>
            </h2>
            
            <p className="text-lg text-slate-200 mb-8 max-w-xl mx-auto lg:mx-0">
              Our trauma team and rapid response ambulance services are ready round-the-clock for critical situations with advanced life support.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <a
                href="tel:1066"
                className="group relative inline-flex items-center justify-center gap-3 bg-red-600 text-white px-8 py-5 rounded-full font-semibold text-xl hover:bg-red-500 transition-all shadow-[0_0_36px_rgba(220,38,38,0.35)]"
              >
                <PhoneCall className="w-6 h-6 animate-pulse" />
                Call 1066
              </a>
              <a
                href="tel:1066"
                className="flex items-center gap-2 text-white hover:text-red-400 font-medium transition-colors"
              >
                <Ambulance className="w-5 h-5" />
                Ambulance Line <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right side visual */}
          <div className="flex-shrink-0 w-full lg:w-1/3">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center text-center">
                <Activity className="w-8 h-8 text-red-500 mb-3" />
                <h4 className="text-white font-bold text-lg mb-1">Trauma Care</h4>
                <p className="text-slate-400 text-sm">Level 1 Readiness</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center text-center">
                <Ambulance className="w-8 h-8 text-red-500 mb-3" />
                <h4 className="text-white font-bold text-lg mb-1">Ambulance</h4>
                <p className="text-slate-400 text-sm">Rapid Response</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}