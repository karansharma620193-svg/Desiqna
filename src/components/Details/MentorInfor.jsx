// src/components/MentorInfo.jsx
import React from "react";

const row = "flex items-center text-gray-800";
const dot = "w-2 h-2 bg-red-700 rounded-full mr-3 flex-shrink-0";

export default function MentorInfo() {
  return (
    <section className="mb-16">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-6 flex items-center">
            <span className="text-4xl mr-3">👨‍🏫</span>
            Mentor Info
          </h2>

          <div>
            <h3 className="text-2xl font-extrabold text-red-800 mb-4">
              Kumar K (SDE @ Amazon)
            </h3>

            <div className="space-y-2">
              {/* Specializations */}
              <p className={row}>
                <span className={dot}></span>
                Specializes in hard unseen DSA questions (OA + CP + Interviews)
              </p>
              <p className={row}>
                <span className={dot}></span>
                Focused on improving thinking skills of student
              </p>
              <p className={row}>
                <span className={dot}></span>
                Daily personal progress tracking + Best (1-1) mentoring in the country.
              </p>

              {/* Achievements Section */}
              <p className="text-gray-900 font-extrabold pt-6 border-t border-gray-200">
                Achievements:
              </p>
              <p className={row}>
                <span className={dot}></span>
                2100+ rated on Leetcode (Top 1% in world)
              </p>
              <p className={row}>
                <span className={dot}></span>
                International Rank 368 in Google KickStart
              </p>
              <p className={row}>
                <span className={dot}></span>
                All India Rank 12 in Google CodeJam
              </p>
              <p className={row}>
                <span className={dot}></span>
                All India Rank 15 out of 200000 in Hackerearth
              </p>
              <p className={row}>
                <span className={dot}></span>
                All India Rank 26 in LeetCode Weekly Contest
              </p>
              <p className={row}>
                <span className={dot}></span>
                1-1 Mentored 1500+ Students in 5 years
              </p>
              <p className={row}>
                <span className={dot}></span>
                <b>
                  1158 students of Kumar K sir have cracked OFF Campus 20+LPA SDE
                  Offers from Top Tech Companies
                </b>
              </p>
              <p className={row}>
                <span className={dot}></span>
                From Tier-4 college → knows the struggle to OFF Campus Placement
              </p>
              <p className={row}>
                <span className={dot}></span>
                YouTube & LinkedIn (1 Lakh+ followers)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
