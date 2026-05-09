"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    title: "Advancements in Post-Operative Cardiac Care",
    date: "May 12, 2026",
    excerpt: "Discover the latest protocols implemented at Carmel Hospital ensuring faster recovery rates...",
    image: "/carmel_dept/Cardiology-580x360.webp",
  },
  {
    title: "Minimally Invasive Surgical Pathways",
    date: "May 06, 2026",
    excerpt: "How laparoscopic procedures reduce recovery time while maintaining exceptional outcomes...",
    image: "/carmel_dept/Laparoscopic-Surgery-580x360.webp",
  },
  {
    title: "Whole-Person Wellness & Mental Health",
    date: "Apr 28, 2026",
    excerpt: "A compassionate look at integrated psychology services supporting long-term well-being...",
    image: "/carmel_dept/Clinical-Psychology-580x360.webp",
  },
];

export default function News() {
  return (
    <section className="section section-alt border-t border-slate-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="section-kicker mb-4 block">Medical Insights</span>
            <h2 className="section-title">News & articles for our community.</h2>
          </div>
          <button className="text-[var(--medical-blue)] font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All Articles <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 line-clamp-3">
          {articles.map((article, idx) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 group cursor-pointer hover:shadow-2xl transition-shadow"
            >
              <div className="aspect-video bg-slate-200 relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/20 via-transparent to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-3">
                  <Clock className="w-3 h-3" /> {article.date}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[var(--medical-blue)] transition-colors">
                  {article.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <div className="text-[var(--deep-teal)] text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}