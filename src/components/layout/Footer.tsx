import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1b24] border-t border-white/10 items-center text-slate-300 py-16 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <div className="flex-shrink-0 flex items-center gap-2 mb-6">
              <div className="w-28 h-16 rounded-2xl flex items-center justify-center">
                <img
                  src="/carmel_dept/main_logo-1-scaled.webp"
                  alt="Carmel Hospital"
                  className="w-40 h-28 object-contain"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[var(--medical-blue)] transition-colors cursor-pointer">
                FB
              </div>
              <div className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[var(--medical-blue)] transition-colors cursor-pointer">
                IG
              </div>
              <div className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-[var(--medical-blue)] transition-colors cursor-pointer">
                LI
              </div>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-white font-bold mb-6">Centres of Excellence</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#departments" className="hover:text-white hover:ml-2 transition-all flex items-center">Cardiology</a></li>
              <li><a href="#departments" className="hover:text-white hover:ml-2 transition-all flex items-center">Neurology</a></li>
              <li><a href="#departments" className="hover:text-white hover:ml-2 transition-all flex items-center">Nephrology</a></li>
              <li><a href="#departments" className="hover:text-white hover:ml-2 transition-all flex items-center">General Surgery</a></li>
              <li><a href="#departments" className="hover:text-white hover:ml-2 transition-all flex items-center">Pediatrics</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="text-white font-bold mb-6">Patient Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#doctors" className="hover:text-white hover:ml-2 transition-all flex items-center">Find a Doctor</a></li>
              <li><a href="#services" className="hover:text-white hover:ml-2 transition-all flex items-center">Facilities & Services</a></li>
              <li><a href="#contact" className="hover:text-white hover:ml-2 transition-all flex items-center">Contact & Directions</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-slate-300 mt-0.5" />
                <span>+91 484 262 5555</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-slate-300 mt-0.5" />
                <span>care@carmelhospital.in</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-300 mt-0.5" />
                <span>Aluva, Kerala 683101</span>
              </li>
            </ul>
            
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Carmel Hospital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}