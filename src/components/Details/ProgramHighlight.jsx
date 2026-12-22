// src/components/ProgramHighlights.jsx
import React from "react";

const card = "flex items-start space-x-3 p-4 border border-gray-200 rounded-lg";
const dot = "w-2 h-2 bg-red-700 rounded-full mt-2 flex-shrink-0";
const text = "text-gray-900 font-bold";

export default function ProgramHighlights() {
  return (
    <section className="mb-16">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-8 flex items-center justify-center">
            <span className="text-4xl mr-3">📅</span>
            Program Highlights
          </h2>

          {/* Highlights grid */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>Daily Live Classes (Mon–Fri)</span>
            </div>
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>Sat–Sun: 1-1 Mentoring</span>
            </div>
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>24×7 Doubt Support</span>
            </div>
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>851 Hr Structured Recorded Course</span>
            </div>
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>FAANGM Job Referral Support (Top 500 Companies)</span>
            </div>
            <div className={card}>
              <div className={dot}></div>
              <span className={text}>Separate Training Batches for Non-IT Professionals</span>
            </div>
          </div>

          {/* Callout */}
          <div className="mt-6 p-5 bg-gray-900 rounded-xl text-white">
            <p className="font-bold">
              Apart from Daily Live Training Our Structured Recorded Course includes:
            </p>
            <p className="text-sm mt-1 text-gray-300">
              DSA + OA + CP + LLD + HLD + Full Stack Development + CS Fundamentals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
