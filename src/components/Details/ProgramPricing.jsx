import React, { useState } from "react";

const programLinks = [
  {
    id: 1,
    title: "Complete Program Guide",
    description: "Detailed curriculum, learning outcomes, and roadmap",
    url: "https://docs.google.com/document/d/1Qa2oA2wN9VdoNHz94lnedHokAl0jC-wVs4EOINVuswc/edit?usp=drivesdk",
    icon: "📋",
    color: "from-red-700 to-red-700",
    bgColor: "bg-white"
  },
  {
    id: 2,
    title: "Official Website",
    description: "Explore our platform and community",
    url: "https://training.desiqna.in",
    icon: "🌐",
    color: "from-red-700 to-red-700",
    bgColor: "bg-white"
  },
  {
    id: 3,
    title: "Complete Syllabus",
    description: "Topic-wise breakdown and learning objectives",
    url: "https://training.desiqna.in/Curriculum",
    icon: "📖",
    color: "from-red-700 to-red-700",
    bgColor: "bg-white"
  }
];

const programs = [
  {
    id: 1,
    name: "8-Month Complete Journey",
    duration: "8 Months",
    originalPrice: "₹10,500",
    currentPrice: "₹3,300",
    discount: "68% OFF",
    isPopular: true,
    color: "from-red-700 to-red-700",
    features: [
      "Daily live classes By Kumar K sir (SDE @ Amazon)",
     "FAANGM  + Top PBCs Job Referrals",
      "851+ Hours Recorded Content",
      "Personalized 1-1 Mentoring",
      "Mock Interviews",
      "Placement Assistance",
      
      
    ],
    highlight: "Most Popular Choice"
  },
  {
    id: 2,
    name: "4-Month Fast Track",
    duration: "4 Months",
    currentPrice: "₹3,100",
    color: "from-red-700 to-red-700",
     features: [
      "Daily live classes By Kumar K sir (SDE @ Amazon)",
     "FAANGM  + Top PBCs Job Referrals",
      "851+ Hours Recorded Content",
      "Personalized 1-1 Mentoring",
      "Mock Interviews",
      "Placement Assistance",
      
      
    ],
    highlight: "Quick Results"
  }
];

export default function ProgramPricing() {
  const [ setSelectedProgram] = useState(1);

  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Program Details
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about transforming your coding career
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Program Details */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="text-center mb-8">
                <div className="inline-block p-3 bg-red-100 rounded-full mb-4">
                  <div className="bg-white rounded-full p-2">
                    <span className="text-3xl">📚</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Explore Our Programs</h3>
                <p className="text-gray-600">Get detailed information about our curriculum and approach</p>
              </div>

              <div className="space-y-4">
                {programLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block ${link.bgColor} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform border border-gray-200`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-r ${link.color} rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300`}>
                        {link.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 mb-1 group-hover:text-red-700 transition-colors">
                          {link.title}
                        </h4>
                        <p className="text-sm text-gray-600">{link.description}</p>
                      </div>
                      <div className="text-2xl text-gray-400 group-hover:text-red-700 group-hover:translate-x-1 transition-all duration-300">
                        →
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
              <div className="text-center mb-8">
                <div className="inline-block p-3 bg-red-100 rounded-full mb-4">
                  <div className="bg-white rounded-full p-2">
                    <span className="text-3xl">💰</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Cohort Plans</h3>
                
                
               <a
  href="https://docs.google.com/forms/d/1t_Po_G3jdI6D1xfOGyPvSQeyE7fdmlW7MD-WLCr_n2Y/viewform?edit_requested=true"
  target="_blank"
  rel="noopener noreferrer"
  className="text-red-700 underline"
>
  Choose the perfect program for your learning journey
</a>

              </div>

              <div className="space-y-4">
                {programs.map((program) => (
                  <div
                    key={program.id}
                    className={`relative bg-white border border-gray-200 rounded-2xl p-6 text-gray-900 shadow-sm hover:shadow-lg transition-all duration-300 ${
                      program.isPopular ? 'ring-2 ring-red-700' : ''
                    }`}
                  >
                    {/* Popular Badge */}
                    {program.isPopular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <div className="bg-red-700 text-white px-4 py-1 rounded-full text-sm font-bold">
                          {program.highlight}
                        </div>
                      </div>
                    )}

                    {/* Program Header */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xl font-bold">{program.name}</h4>
                        <span className="bg-gray-100 px-3 py-1 whitespace-nowrap rounded-full text-sm">
                          {program.duration}
                        </span>
                      </div>

                      {/* Pricing */}
                      <div className="flex items-center gap-3">
                        {program.originalPrice && (
                          <>
                            <span className="text-lg line-through opacity-75">
                              {program.originalPrice}
                            </span>
                            <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                              {program.discount}
                            </span>
                          </>
                        )}
                        <span className="text-3xl font-bold">{program.currentPrice}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {program.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-red-700 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                   <button
  className="w-full bg-red-700 hover:bg-red-800 py-3 px-6 rounded-lg font-bold transition-colors text-white"
  onClick={() => window.open(
    "https://docs.google.com/forms/d/1t_Po_G3jdI6D1xfOGyPvSQeyE7fdmlW7MD-WLCr_n2Y/viewform?edit_requested=true",
    "_blank"
  )}
>
  Choose This Program
</button>

                  </div>
                ))}
              </div>

              {/* Special Offer Box */}
              <div className="mt-6 bg-white border border-gray-200 rounded-2xl p-6 border-2 border-dashed border-red-300">
                <div className="text-center">
                  <div className="text-2xl mb-2">🎁</div>
                  <h4 className="font-bold text-gray-800 mb-1">Bonus Included</h4>
                  
                  <p className="text-gray-700">
                    <span className="text-xl font-bold text-red-700">500+Hour</span> 
                    
                    <span className="ml-1">Full Stack Dev + System Design Recorded Course</span>
                  </p>
                  <div className="text-sm text-gray-600 mt-2">
                    Access to premium recorded content worth ₹15,000 - Absolutely FREE!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
