// src/components/HeroHeader.jsx
import React from "react";
export default function HeroHeader() {
  return (
    <header className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-5 leading-snug sm:leading-tight md:leading-tight">
            🚀 We Train Students, Freshers & Experienced Professionals
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-red-800 px-2">
            for Top Product Based FAANGM Companies that pay very high 💰🔥🥳
          </p>
        </div>
      </div>
    </header>
  );
}