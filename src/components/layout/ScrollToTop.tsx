"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AT_Y = 320;

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AT_Y);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full border border-white/80 bg-white/90 text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur-xl transition-all duration-300 hover:text-[var(--medical-blue)] hover:shadow-xl ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="mx-auto h-5 w-5" />
    </button>
  );
}
