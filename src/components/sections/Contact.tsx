"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-kicker mb-4 block">Reach Out</span>
            <h2 className="section-title">
              We're here for you around the clock.
            </h2>
            
            <div className="flex flex-col gap-6 mt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[var(--medical-blue)] flex justify-center items-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Location</h4>
                  <p className="text-slate-600">Ashokapuram P.O, Aluva<br/>Ernakulam, Kerala 683101</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-[var(--deep-teal)] flex justify-center items-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Contact</h4>
                  <p className="text-slate-600">Helpline: +91 484 2835000<br/>Emergency: 1066</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex justify-center items-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Working Hours</h4>
                  <p className="text-slate-600">Emergency & Pharmacy: 24/7<br/>OPD: Mon - Sat, 8AM - 8PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="surface-card p-8"
          >
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">Contact & Directions</h3>
            <p className="text-slate-600 leading-relaxed">
              For appointments and general inquiries, please call our helpline or visit the hospital. Emergency services remain available 24/7.
            </p>
            <div className="mt-8 grid gap-3">
              <a
                href="tel:+914842835000"
                className="w-full bg-white text-[var(--medical-blue)] border border-slate-200 px-5 py-3 rounded-xl font-semibold hover:border-[var(--medical-blue)] hover:shadow-sm transition-all"
              >
                Call Helpline: +91 484 2835000
              </a>
              <a
                href="tel:1066"
                className="w-full bg-red-50 text-red-700 border border-red-100 px-5 py-3 rounded-xl font-semibold hover:border-red-300 hover:shadow-sm transition-all"
              >
                Emergency: 1066
              </a>
              <a
                href="mailto:care@carmelhospital.in"
                className="w-full bg-white text-slate-700 border border-slate-200 px-5 py-3 rounded-xl font-semibold hover:border-slate-300 hover:shadow-sm transition-all"
              >
                Email: care@carmelhospital.in
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}