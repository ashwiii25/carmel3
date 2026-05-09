import React from "react";
import { Stethoscope, Activity } from "lucide-react";

export default function QuickAccess() {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2 p-2">
      <div className="bg-white/85 backdrop-blur-xl rounded-2xl p-2 flex flex-col gap-2 border border-white/60 shadow-xl">
        <a href="#doctors" className="group relative p-3 rounded-xl hover:bg-white transition-colors flex items-center justify-center text-[var(--deep-teal)]">
          <Stethoscope className="w-5 h-5" />
          <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-medium py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all shadow-lg whitespace-nowrap pointer-events-none">
            Find a Doctor
          </span>
        </a>
        <a href="#emergency" className="group relative p-3 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center text-red-500">
          <Activity className="w-5 h-5" />
          <span className="absolute right-full mr-4 bg-red-600 text-white text-sm font-medium py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all shadow-lg whitespace-nowrap pointer-events-none">
            Emergency Care
          </span>
        </a>
      </div>
    </div>
  );
}