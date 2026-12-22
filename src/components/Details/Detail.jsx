import React from 'react'
import HeroHeader from '../Details/Header'
import WhyDSASection from '../Details/WhyDSA'
import ProgramHighlights from '../Details/ProgramHighlight'
import MentorInfo from '../Details/MentorInfor'
import SuccessStories from '../Details/Achievement'
import CohortPlans from '../Details/CohortPlan'
import TrainingMethodology from '../Details/TrainingMethology'
import ProgramPricing from '../Details/ProgramPricing'
import ReferralSupport from '../Details/Referral'
import VideoExamples from '../Details/VideoExample'
import TrainingMethod from '../Details/TrainingMethodology'
import YouTubeEmbed from '../Details/YoutubeEmbedded'

const Details = () => {
  return (
    <div
      className="min-h-screen bg-gradient-to-r from-yellow-100 to-red-50 text-gray-900"
      style={{ fontFamily: "Manrope, system-ui, sans-serif" }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
      />
      <HeroHeader />
      <YouTubeEmbed />
      <WhyDSASection />
      <ProgramHighlights />
      <MentorInfo />
      <VideoExamples />
      <TrainingMethod />
      <SuccessStories />
      <CohortPlans />
      <TrainingMethodology />
      <ProgramPricing />
      <ReferralSupport />
    </div>
  )
}

export default Details
