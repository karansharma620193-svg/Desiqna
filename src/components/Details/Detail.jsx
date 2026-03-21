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
import Footer from '../Details/Footer'
import VideoExamples from '../Details/VideoExample'
import TrainingMethod from '../Details/TrainingMethodology'
import YouTubeEmbed from '../Details/YoutubeEmbedded'
const Details = () => {
  return (
    <div>
      <HeroHeader />
      <YouTubeEmbed/>
      <WhyDSASection/>
      
      <ProgramHighlights/>
      <MentorInfo/>
      <VideoExamples/>
      <TrainingMethod/>
      <SuccessStories/>
      <CohortPlans/>
      <TrainingMethodology/>
      <ProgramPricing/>
      <ReferralSupport/>
    
    </div>
  )
}

export default Details
