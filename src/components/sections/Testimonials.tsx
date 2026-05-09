"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The level of care my father received was beyond our expectations. The doctors were not only specialists but deeply compassionate human beings.",
    author: "Sarah Matthew",
    role: "Patient Family",
  },
  {
    quote: "From the emergency response team to the post-op care, Carmel Hospital operates with a level of precision and warmth that is truly rare.",
    author: "Rahul Varghese",
    role: "Recovered Patient",
  },
  {
    quote: "Clean, professional, and reassuring. The pediatric department made my daughter feel extremely comfortable during a stressful time.",
    author: "Anitha Joy",
    role: "Parent",
  }
];

export default function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-kicker mb-4 block">Patient Stories</span>
          <h2 className="section-title">Voices of recovery and reassurance.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="soft-card p-8 relative hover:shadow-xl transition-shadow"
            >
              <Quote className="w-9 h-9 text-[var(--soft-cyan)] mb-6" />
              <p className="text-slate-700 leading-relaxed text-lg mb-8">
                "{item.quote}"
              </p>
              <div>
                <h4 className="font-bold text-slate-900">{item.author}</h4>
                <p className="text-sm text-[var(--medical-blue)] font-medium">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}