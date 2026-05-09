"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Stethoscope } from "lucide-react";

const doctors = [
  {
    name: "Dr. Vinod Thomas",
    speciality: "Cardiology",
    experience: "20+ Years",
    image: "/carmel_doc/Dr.Vinod-Thomas-500x500.webp",
  },
  {
    name: "Dr. Sr. Litty Maria",
    speciality: "General Surgery",
    experience: "15+ Years",
    image: "/carmel_doc/Dr.Sr_.Litty-Maria-500x500.webp",
  },
  {
    name: "Dr. Jimmy Jose",
    speciality: "Neurology",
    experience: "18+ Years",
    image: "/carmel_doc/Dr.Jimmy-Jose-500x500.webp",
  },
  {
    name: "Dr. Mathew Issac",
    speciality: "Orthopedics",
    experience: "22+ Years",
    image: "/carmel_doc/Dr.Mathew-Issac-500x500.webp",
  },
  {
    name: "Dr. Nithya Nathan",
    speciality: "Dermatology",
    experience: "16+ Years",
    image: "/carmel_doc/Dr.Nithya-Nathan.webp",
  },
  {
    name: "Dr. Prema George",
    speciality: "Pediatrics",
    experience: "19+ Years",
    image: "/carmel_doc/Dr.Prema-George-500x500.webp",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="section section-alt overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="section-kicker mb-4 block">Our Experts</span>
            <h2 className="section-title">Meet the specialists who guide your care.</h2>
            <p className="section-lead mt-5">
              Experienced clinicians who listen first, explain clearly, and plan with your family in mind.
            </p>
          </div>
          
          <button className="bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all shadow-sm h-fit">
            View Directory
          </button>
        </div>

        {/* Carousel / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group relative rounded-3xl bg-white border border-slate-200 overflow-hidden hover:shadow-2xl transition-all duration-500"
            >
              {/* Image Section */}
              <div className="aspect-[4/3] bg-slate-200 relative overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 via-transparent to-transparent z-0"></div>
                
                {/* Overlay details */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-end p-6">
                   <button className="w-full bg-[var(--medical-blue)] text-white flex items-center justify-center gap-2 py-3 rounded-xl font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-[var(--deep-teal)]">
                     <ArrowRight className="w-4 h-4" /> View Profile
                   </button>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-50 text-[var(--medical-blue)] text-xs font-bold rounded-full">
                    {doc.speciality}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                    <Award className="w-3 h-3" /> {doc.experience}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-[var(--medical-blue)] transition-colors">
                  {doc.name}
                </h3>
                <div className="flex items-center gap-1 text-slate-500 text-sm">
                  <Stethoscope className="w-4 h-4" /> Carmel Hospital
                </div>
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}