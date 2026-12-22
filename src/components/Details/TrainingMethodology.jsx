// src/components/TrainingMethodology.jsx
import React from "react";

const card = "bg-white rounded-xl border border-gray-200 p-6";
const cardTitle = "text-xl font-bold text-gray-900 mb-2";

export default function TrainingMethod() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-6">
          🚀 Training Methodology
        </h2>

        {/* Success Story */}
        <div className="bg-gray-900 rounded-xl p-6 mb-8 text-white">
          <p className="text-lg font-bold mb-3">
            🏆 Kumar K student achieves{" "}
            <span className="text-blue-300">World Rank 50 / 25,000</span> in
            LeetCode Weekly  DSA Contest after{" "} completing our{" "}
            <span className="text-blue-300">851hr hard level DSA + OA + CP  Course</span>.
          </p>
          <a
            href="https://www.linkedin.com/posts/vinit-tekwani_leetcode-leetcodecontest-dsa-activity-7164664196817674240-FTHM/?utm_source=share&utm_medium=member_desktop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-red-800 transition-colors"
          >
            🔗 See LinkedIn Post
          </a>
        </div>

        {/* Unique Methodology */}
        <div className="space-y-5">
          <p className="text-gray-700 text-lg leading-relaxed">
            We train in a{" "}
            <span className="font-bold text-red-700">very different way</span>{" "}
            – focusing not just on easy popular interview questions, but also on{" "}
            <span className="font-bold text-red-700">
              hard unseen OA problems of top tech companies
            </span>{" "}
            and{" "}
            <span className="font-bold text-red-700">contest-level problems</span>
            .
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
            Our students develop{" "}
            <span className="font-bold">deep problem-solving skills</span> and
            the ability to tackle{" "}
            <span className="italic text-red-800">new unseen questions</span>{" "}
            confidently.
          </p>
        </div>

        {/* Highlights in Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          <div className={card}>
            <h3 className={cardTitle}>👨‍🏫 Custom Batches</h3>
            <p className="text-gray-600">
              Separate training for <b>Beginners</b>, <b>Intermediate</b>, and{" "}
              <b>Advanced</b> levels.
            </p>
          </div>

          <div className={card}>
            <h3 className={cardTitle}>🤝 Personal Attention</h3>
            <p className="text-gray-600">
              Every student is guided personally with{" "}
              <b>daily progress tracking</b> so no one goes off-track.
            </p>
          </div>

          <div className={card}>
            <h3 className={cardTitle}>💬 24x7 Doubt Support</h3>
            <p className="text-gray-600">
              Get instant help for even the{" "}
              <b>hardest DSA problems inside & outside</b> the course.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
