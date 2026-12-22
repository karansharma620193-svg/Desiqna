import React from 'react';
import { Check, X } from 'lucide-react';

export default function CourseComparison() {
  const comparisons = [
    {
      feature: "Daily Live Interactive Classes",
      kumarK: true,
      others: false
    },
    {
      feature: "One-on-One Mentorship with Kumar K Sir",
      kumarK: true,
      others: false
    },
     {
      feature: "Direct Job Referrals(FAANGM + top PBC)",
      kumarK: true,
      others: false
    },
    {
      feature: "Personalized Doubt Clearing(24*7 Doubt Support)",
      kumarK: true,
      others: false
    },
    {
      feature: "851 Hr updated DSA Course Content(DSA + OA + Interview + CP prep)",
      kumarK: true,
      others: false
    },
    
   
   
    
  
  ];

  return (
    <div className="bg-gradient-to-r from-yellow-100 to-red-50 py-16 px-4" style={{ fontFamily: "Manrope, system-ui, sans-serif" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
            Special Cohort Features
          </h1>
          <p className="text-gray-600 text-lg">
            See what makes Kumar K Sir's cohort stand out
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="py-5 px-3 md:px-6 text-left text-sm md:text-base font-bold">
                    Features
                  </th>
                  <th className="py-5 px-3 md:px-6 text-center text-sm md:text-base font-bold">
                    Kumar K Sir's Cohort
                  </th>
                  <th className="py-5 px-3 md:px-6 text-center text-sm md:text-base font-bold">
                    Other Courses
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 last:border-0 hover:bg-yellow-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="py-5 px-3 md:px-6 text-sm md:text-base text-gray-900 font-bold">
                      {item.feature}
                    </td>
                    <td className="py-5 px-3 md:px-6 text-center">
                      {item.kumarK ? (
                        <div className="flex justify-center">
                          <div className="bg-green-100 rounded-full p-1.5 md:p-2">
                            <Check className="text-green-600 w-5 h-5" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-center">
                          <div className="bg-red-100 rounded-full p-1.5 md:p-2">
                            <X className="text-red-600 w-5 h-5" />
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="py-5 px-3 md:px-6 text-center">
                      {item.others ? (
                        <div className="flex justify-center">
                          <div className="bg-green-100 rounded-full p-1.5 md:p-2">
                            <Check className="text-green-600 w-5 h-5" />
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-center">
                          <div className="bg-red-100 rounded-full p-1.5 md:p-2">
                            <X className="text-red-600 w-5 h-5" />
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        
      </div>
    </div>
  );
}