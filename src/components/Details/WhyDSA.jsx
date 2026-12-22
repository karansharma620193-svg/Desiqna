// src/components/WhyDSASection.jsx
import React from "react";

export default function WhyDSASection() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Why DSA + OA Section */}
      <section className="mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-6 flex items-center flex-wrap">
            <span className="text-3xl sm:text-4xl mr-3">❓</span>
            Why{" "}
            <span className="text-red-800 ml-2">
              DSA (OA + Interview) Prep is Needed
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
            Top companies{" "}
            <span className="font-bold text-red-700">LIVE and BREATHE DSA</span>{" "}
            in every coding round and interview — being "average" is no longer enough.
          </p>

          <div className="space-y-4">
            <p className="text-gray-800 text-sm sm:text-base md:text-lg">
              <span className="font-bold">💡 2026 Hiring Trend:</span> Companies are asking{" "}
              <span className="font-semibold">hard, unseen, story-based DSA problems</span> in Online Assessments.
              Interviewers follow up with{" "}
              <span className="font-semibold">medium-to-hard new problems</span> to test real depth of understanding.
            </p>

            <p className="text-gray-800 text-sm sm:text-base md:text-lg">
              If you're only solving{" "}
              <span className="italic">easy–medium Standard influencer DSA sheet problems</span>,
              you're preparing at the surface level — and that won't cut it anymore. 🚀
            </p>
          </div>

          {/* Key points */}
          <div className="mt-8">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
              To crack FAANGM + top product-based companies, you must:
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm sm:text-base md:text-lg">
              <li>
                ✅ Build <span className="font-bold">intuition</span> for hard, unseen problems
              </li>
              <li>
                ✅ Sharpen <span className="font-bold">logic & analytical thinking</span>
              </li>
              <li>
                ✅ Train for <span className="font-bold">real OA & interview difficulty</span>
              </li>
              <li>
                ✅ Master full-stack (Java + Python+Mern) <span className="font-bold"> development with industry level  projects and training tailored for your success.</span>
              </li>
              <li>
                ✅ Crack top-tech interviews  <span className="font-bold">  with our industry-oriented System Design training..</span>
              </li>
            </ul>
          </div>

          {/* Callout */}
          <div className="mt-10 p-4 sm:p-6 bg-gray-900 rounded-xl">
            <p className="text-white text-base sm:text-lg leading-relaxed">
              👉 That's exactly what{" "}
              <span className="font-bold text-blue-300">our program</span> does — it takes your{" "}
              <span className="font-bold">DSA + OA + CP prep</span> to the{" "}
              <span className="font-bold">MAX level</span> so you can stand out and land your dream offer 🚀
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
