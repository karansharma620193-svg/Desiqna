import { lazy, Suspense } from "react";
const Page = lazy(() => import("../Features/page"));
import { data } from "./data/data";
import { FaWhatsapp } from "react-icons/fa";
import Feature1 from "../Recent copy/components/Feature";
import RecPage1 from "../Recent copy/page";
import { Link } from "react-router-dom";
import { FaArrowAltCircleRight } from "react-icons/fa";
import ChatSwiper from "../Referral/Refer";
import DirectImageDisplay from "../Referral/Refer";
import ImageCarousel from "../Referral/Refer";
import YouTubeEmbed from "../Youtube";
import CourseComparison from "../Comparison/Compare";
import YouTubeEmbed1 from "../Youtube1";
import YouTubeEmbed2 from "../Youtube2";
import CPPage2 from "../Features copy/page2";

const Lower = lazy(() => import("../Lower/Page"));
const CPPage = lazy(() => import("../Features copy/page"));
const RecPage = lazy(() => import("../Recent/page"));

function HeroSection() {
  return (
    <>
      <section className="mt-[-1rem]">
        <section className="text-gray-600 body-font bg-gradient-to-r to-red-50 from-yellow-100">
          <div className="overflow-hidden whitespace-nowrap py-6">
            <div className="animate-marquee inline-block text-red-600 text-3xl font-bold">
              Looking for a High-Paying Job/Internship? With 1-1 mentoring,
              structured training, and referral support, we help you land your
              dream offer 🚀
            </div>
          </div>
          <div className="container mx-auto px-5 py-28 md:flex md:flex-row md:justify-center">
            <div className="md:w-1/2 lg:pr-24 md:pr-15 mb-16 md:mb-0  ml-5 ">
              <span className="text-xl text-black font-sans font-bold edu-revo">
                {data.span1} <span className="text-red-700">{data.span2}</span>
              </span>
              <h1 className="font-sans leading-snug text-5xl   mt-4  font-extrabold text-gray-900 banner-title">
                {data.h1} <span className="mt-6 text-red-900  ">{data.h2}</span>
                <p className="font-sans text-3xl  bg-red-500 hidden lg:inline-block" />
                {data.subh1} {data.subh2}
              </h1>
              <ol className="mt-3 ">
                <li className="mb-4 leading-normal text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      Kumar K Complete DSA Course + Job Referral Support Cohort
                    </span>
                  </div>
                </li>
                <li className="mb-4 leading-normal text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>{data.ul1}</span>
                  </div>
                </li>
                <li className="mb-4  md:items-start leading-normal  text-md  text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-red-500 text-2xl">
                      {" "}
                      DSA Mentor: 2200+ (Guardian) rated on {"    "}
                      <a
                        href="https://leetcode.com/u/godiswithme/"
                        className="text-blue-800"
                      >
                        Leetcode (Top 1% in world),
                      </a>{" "}
                      <a
                        href="https://www.linkedin.com/posts/kumark1_codeforces-dsa-rating-activity-7389162839816572928-9TVp?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c"
                        className="text-blue-800"
                      >
                        {" "}
                        Expert Rated on Codeforces
                      </a>
                    </span>
                  </div>
                </li>
                <li className="mb-4  md:items-start leading-normal  text-md  text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-blue-800 text-2xl">
                      <a href="https://www.youtube.com/watch?v=j1SOLU_UVkI&ab_channel=KumarK%5BAmazon%5D">
                        Youtube
                      </a>{" "}
                      <span className="text-red-500">&& </span>
                      <a
                        href="https://www.linkedin.com/in/kumark1/"
                        className="ml-2 text-blue-800"
                      >
                        Linkedin (1 Lakh + followers)
                      </a>
                    </span>
                  </div>
                </li>
                <li className="mb-4  md:items-start leading-normal  text-md  text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-red-500 text-2xl">
                      {" "}
                      1158 {"  "} Students from Tier-3 colleges have Cracked 20+
                      LPA {"  "} offers in the last 18 months.
                    </span>
                  </div>
                </li>
                <li className="mb-4  md:items-start leading-normal  text-md  text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span className="text-red-500 text-2xl">
                      {" "}
                      Kumar K secures{" "}
                      <a href="https://www.linkedin.com/feed/update/urn:li:activity:7384452805387784192/">
                        <span className="text-blue-500">
                          All India Rank 7 (World Rank 83)
                        </span>
                      </a>{" "}
                      in Facebook(Meta) HackerCup 2025
                    </span>
                  </div>
                </li>
                <li className="mb-4 md:items-start leading-normal text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      Separate Daily Live training Cohort for Beginners vs
                      Intermediates{" "}
                    </span>
                  </div>
                </li>
                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span> {data.ul3}</span>
                  </div>
                </li>
                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      {" "}
                      <span className="text-red-500">
                        <a href="https://www.linkedin.com/posts/activity-7429195650988261377-P6vJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c">
                          1-1 Personalized
                        </a>
                      </span>{" "}
                      <a
                        className="text-blue-500"
                        href="https://www.youtube.com/watch?v=LMNoxPgQBP8"
                      >
                        Mentoring{" "}
                      </a>{" "}
                      &{" "}
                      <a
                        className="text-blue-500"
                        href="https://youtu.be/87C9bkJSkPI?si=ELsDbuVis06sonLY"
                      >
                        Consulting
                      </a>{" "}
                      + Daily Live Training by Kumar K Sir (SDE @ Amazon)
                    </span>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      {" "}
                      With hours of personalized 1-1 mentoring, Kumar K Sir
                      works directly on your individual challenges — helping
                      many students land high-paying tech offers.
                    </span>
                  </div>
                </li>
                {/* <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span> {data.ul6}</span>
                  </div>
                </li> */}
                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    {data.ul4}
                  </div>
                </li>

                <li className="mb-6 leading-normal text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      Review of{" "}
                      <a
                        className="text-blue-500 hover:underline"
                        href="https://youtu.be/wuRmNNpYGMg?si=bHIe-eh9zLZ_jAqE"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live DSA Classes
                      </a>{" "}
                      by Kumar K Sir -{" "}
                      <a
                        className="text-blue-500 hover:underline"
                        href="https://www.linkedin.com/posts/komal-maurya-660ab3293_dsa-treedp-rerooting-ugcPost-7439965039094124544-oIES"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Review 1
                      </a>{" "}
                      |{" "}
                      <a
                        className="text-blue-500 hover:underline"
                        href="https://www.linkedin.com/posts/mradul-singh-tawar-44ab90250_dynamicprogramming-dp-algorithms-ugcPost-7447584731594178562-lHes?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Review 2
                      </a>
                    </span>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    Comprehensive Coverage of All DSA Patterns + Topics + New
                    Tricks as per recent trend of 2026 Online Assessments and
                    Technical Interviews of top product based companies.
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <p>
                      System Design -{" "}
                      <a
                        className="text-blue-500 px-1"
                        href="https://youtu.be/T2qjS2uD-EI?si=64P6oLU3AL1Q1yXM"
                      >
                        {" "}
                        Example1{" "}
                      </a>{" "}
                    </p>
                    <a
                      className="text-blue-500 px-1"
                      href="https://youtu.be/dtRsscVAEyo?si=cZkzDogc_cTmy5-Y"
                    >
                      {" "}
                      Example2{" "}
                    </a>{" "}
                    {"  "}

                     <a
                      className="text-blue-500 px-1"
                      href="https://youtu.be/fCE0O16NazE?si=wYQX83JKq-vSgZCf"
                    >
                      {" "}
                      Example3{" "}
                    </a>{" "}
                    {"  "}
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />

                    <p>
                      Low Level Design -{" "}
                      <a
                        className="text-blue-500 px-1"
                        href="https://youtu.be/hPD9x_Ps-MU?si=3_PwKhFB5h58g923"
                      >
                        {" "}
                        Example{" "}
                      </a>{" "}
                    </p>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />

                    <p>
                      Competitive Programming -{" "}
                      <a
                        className="text-blue-500 px-1"
                        href="http://youtube.com/watch?v=qluJsoVZ9ZM&lc=UgwZ7SA0Ex2u9aqUz4t4AaABAg"
                      >
                        {" "}
                        Example{" "}
                      </a>{" "}
                    </p>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />

                    <p>
                      Mock Interview -{" "}
                      <a
                        className="text-blue-500 px-1"
                        href="https://www.youtube.com/watch?v=o4I5YTBoR8o"
                      >
                        {" "}
                        Example{" "}
                      </a>{" "}
                    </p>
                  </div>
                </li>

                <li className="mb-6 leading-normal text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    <span>
                      Each day a student cracks{" "}
                      <a
                        className="text-blue-500 inline hover:underline"
                        href="https://www.linkedin.com/feed/update/urn:li:activity:7437168456405401600/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {" "}
                        20+ LPA SDE offer
                      </a>{" "}
                      in our program!
                    </span>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    Price for December Cohort  {"   "} :
                    <span className="text-2xl  pl-5 text-red-700">₹10000</span>
                    {"    "} {"    "}
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                     Christmas Offer valid(till 25th Dec) on December Cohort : : <del className="text-red-600 text-2xl pl-2">₹ 10000</del> {"    "}
                    <span className="text-r ed-500 text-2xl ml-2">₹ 3300 </span>
                  </div>
                </li>

                <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    500+ Recent  Job Referrals given to Cohort Students : {" "} <a className="text-blue-600 text-2xl pl-3" href="https://www.youtube.com/@kumarkdsa/posts">Referrals</a>
                   
                  </div>
                </li>
                 {/* <li className="mb-6  md:items-start  leading-normal  text-md text-gray-900 font-sans font-bold">
                  <div className="flex items-start">
                    <FaArrowAltCircleRight className="text-orange-500 mt-1 mr-2 flex-shrink-0" />
                    Extra discount only for today due to Dussehra offer : <del className="text-red-600 text-2xl pl-2">₹5000</del> {"    "}
                    <span className="text-r ed-500 text-2xl pl-2">₹3300 </span>
                  </div>
                </li> */}
              </ol>

              <div className="flex flex-wrap gap-4 md:justify-start">
                {/* Google Form Button */}
                <a
                  aria-label="contact"
                  href="https://docs.google.com/forms/d/1t_Po_G3jdI6D1xfOGyPvSQeyE7fdmlW7MD-WLCr_n2Y/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    role="button"
                    className="border-2 rounded-lg border-orange-500 relative h-12 w-48 overflow-hidden bg-white px-3 text-red-500 shadow-2xl transition-all 
                 before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
                 before:bg-orange-500 before:transition-all before:duration-500 
                 hover:text-white hover:shadow-orange-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-lg font-semibold">
                      {data.button}
                    </span>
                  </button>
                </a>
                <Link to="/achiver">
                  {" "}
                  <button
                    role="button"
                    className="border-2 rounded-lg border-orange-500 relative h-12 w-48 overflow-hidden bg-white px-3 text-red-500 shadow-2xl transition-all 
                 before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
                 before:bg-orange-500 before:transition-all before:duration-500 
                 hover:text-white hover:shadow-orange-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-md font-semibold">
                      Recent 500 selections (20+LPA)
                    </span>
                  </button>
                </Link>

                {/* Another Button */}
                <a
  aria-label="WhatsApp"
  href="https://wa.me/919798316854"
  target="_blank"
  rel="noopener noreferrer"
>
  

                  <button
                    role="button"
                    className="border-2 rounded-lg border-green-500 relative h-12 w-52 overflow-hidden bg-white px-3 text-green-600 shadow-2xl transition-all 
               before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
               before:bg-green-500 before:transition-all before:duration-500 
               hover:text-white hover:shadow-green-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-lg font-semibold">
                      WhatsApp Call 📞
                    </span>
                  </button>
                </a>

                {/* Program Details Button */}
                <a
                  aria-label="program"
                  href="Details/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    role="button"
                    className="border-2 rounded-lg border-orange-500 relative h-12 w-56 overflow-hidden bg-white px-3 text-red-500 shadow-2xl transition-all 
                 before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
                 before:bg-orange-500 before:transition-all before:duration-500 
                 hover:text-white hover:shadow-orange-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-lg font-semibold">
                      {" "}
                      Program Details
                    </span>
                  </button>
                </a>

                {/* WhatsApp Button */}
                <a
                  aria-label="whatsapp"
                  href="https://api.whatsapp.com/send/?phone=918433719235&text&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    role="button"
                    className="border-2 rounded-lg border-orange-500 relative h-12 w-48 overflow-hidden bg-white px-3 text-red-500 shadow-2xl transition-all 
                 before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
                 before:bg-orange-500 before:transition-all before:duration-500 
                 hover:text-white hover:shadow-orange-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-lg font-semibold">
                      {data.button1}
                    </span>
                  </button>
                </a>

                {/* Drive Button */}
                <a
                  aria-label="course"
                  href="https://drive.google.com/file/d/1FG_ovSM5tvQ1lJBLSTgQB-pLW7NPlo_E/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button
                    role="button"
                    className="border-2 rounded-lg border-orange-500 relative h-12 w-48 overflow-hidden bg-white px-3 text-red-500 shadow-2xl transition-all 
                 before:absolute before:bottom-0 before:left-0 before:top-0 before:z-0 before:h-full before:w-0 
                 before:bg-orange-500 before:transition-all before:duration-500 
                 hover:text-white hover:shadow-orange-500 hover:before:left-0 hover:before:w-full"
                  >
                    <span className="relative z-10 text-lg font-semibold">
                      {data.butt2}
                    </span>
                  </button>
                </a>
              </div>
            </div>

            <div className="md:w-1/2 mt-[-2rem] w-full lg:max-w-lg ml-1">
              <img
                className="object-cover object-center rounded-md shadow-lg transition-transform duration-500 transform hover:scale-105"
                alt="hero"
                src="./Photo/Banner.png"
              />
              <YouTubeEmbed />
              <YouTubeEmbed1 />
              <YouTubeEmbed2 />
            </div>
          </div>
        </section>
      </section>

      <Suspense fallback={<></>}>
        <CourseComparison />
         <CPPage2/>
        <RecPage1 />
       
        {/* <OnetoOneMentoring/> */}
        <RecPage />
        <ImageCarousel />

        <Page />

        <CPPage />
        <Lower />
      </Suspense>
    </>
  );
}

export default HeroSection;