import { lazy, Suspense } from "react";
import { data } from "./data/data";
import { Link } from "react-router-dom";
import RecPage1 from "../Recent copy/page";
import ImageCarousel from "../Referral/Refer";
import YouTubeEmbed from "../Youtube";
import CourseComparison from "../Comparison/Compare";
import YouTubeEmbed1 from "../Youtube1";
import YouTubeEmbed2 from "../Youtube2";

const Page = lazy(() => import("../Features/page"));
const Lower = lazy(() => import("../Lower/Page"));
const CPPage = lazy(() => import("../Features copy/page"));
const RecPage = lazy(() => import("../Recent/page"));

const container = "mx-auto max-w-[1248px] px-6";
const link = "text-blue-700 hover:underline";
const item = "border-t border-gray-200 py-5";
const button =
  "inline-flex h-12 items-center justify-center rounded-lg border px-6 text-[15px] font-bold transition-colors";
const plainButton = `${button} border-gray-400 bg-white text-gray-900 hover:border-red-700 hover:text-red-700`;

function HeroSection() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
      />

      <div
        className="mt-[-1rem] bg-gradient-to-r from-yellow-100 to-red-50 text-gray-900"
        style={{ fontFamily: "Manrope, system-ui, sans-serif" }}
      >
        <div className="overflow-hidden whitespace-nowrap py-6">
          <style>{`
            @keyframes hero-marquee {
              from { transform: translateX(100vw); }
              to { transform: translateX(-100%); }
            }
          `}</style>
         <div
  className="inline-block w-[50rem] whitespace-normal py-4 text-xl font-bold text-red-700 md:w-auto md:whitespace-nowrap"
  style={{ animation: "hero-marquee 20s linear infinite" }}
>
  Looking for a High-Paying Job/Internship? With 1-1 mentoring,
  structured training, and referral support, we help you land your
  dream offer 🚀
</div>
        </div>

        {/* Headline and banner */}
        <section className={`${container} flex flex-col gap-14 py-16 lg:flex-row lg:items-center`}>
          <div className="min-w-0 flex-1">
            <span className="text-base font-bold">
              {data.span1} <span className="text-red-700">{data.span2}</span>
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-tight">
              {data.h1} <span className="text-red-800">{data.h2}</span>
              {data.subh1} {data.subh2}
            </h1>
            <ul className="mt-6 list-disc space-y-3.5 pl-5 text-[17px] font-bold leading-relaxed">
              <li>Kumar K Complete DSA Course + Job Referral Support Cohort</li>
              <li>{data.ul1}</li>
              <li>
                DSA Mentor: 2200+ (Guardian) rated on{" "}
                <a href="https://leetcode.com/u/godiswithme/" className={link}>
                  Leetcode (Top 1% in world),
                </a>{" "}
                <a
                  href="https://www.linkedin.com/posts/kumark1_codeforces-dsa-rating-activity-7389162839816572928-9TVp?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c"
                  className={link}
                >
                  Expert Rated on Codeforces
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/watch?v=j1SOLU_UVkI&ab_channel=KumarK%5BAmazon%5D"
                  className={link}
                >
                  Youtube
                </a>{" "}
                &&{" "}
                <a href="https://www.linkedin.com/in/kumark1/" className={link}>
                  Linkedin (1 Lakh + followers)
                </a>
              </li>
            </ul>
          </div>
          <div className="w-full lg:max-w-[502px]">
            <img
              className="w-full rounded-xl shadow-2xl"
              alt="hero"
            src="section2.jpg"
            />
          </div>
        </section>

        {/* Highlights band */}
        <section className="bg-gray-900 text-white">
          <div className={`${container} grid gap-10 py-10 text-xl font-bold leading-normal md:grid-cols-2`}>
            <p>
              1158 Students from Tier-3 colleges have Cracked 20+ LPA offers in
              the last 18 months.
            </p>
            <p>
              Kumar K secures{" "}
              <a
                href="https://www.linkedin.com/feed/update/urn:li:activity:7384452805387784192/"
                className="text-blue-300 hover:underline"
              >
                All India Rank 7 (World Rank 83)
              </a>{" "}
              in Facebook(Meta) HackerCup 2025
            </p>
          </div>
        </section>

        {/* Videos */}
        <section className={`${container} grid items-start gap-6 pt-16 md:grid-cols-3`}>
          <div className="min-w-0">
            <YouTubeEmbed />
          </div>
          <div className="min-w-0">
            <YouTubeEmbed1 />
          </div>
          <div className="min-w-0">
            <YouTubeEmbed2 />
          </div>
        </section>

        {/* Program points and pricing */}
        <section className={`${container} py-16`}>
          <ul className="grid gap-x-14 text-base font-bold leading-relaxed md:grid-cols-2 lg:grid-cols-3">
            <li className={item}>
              Separate Daily Live training Cohort for Beginners vs Intermediates
            </li>
            <li className={item}>{data.ul3}</li>
            <li className={item}>
              <a
                href="https://www.linkedin.com/posts/activity-7429195650988261377-P6vJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c"
                className={link}
              >
                1-1 Personalized
              </a>{" "}
              <a href="https://www.youtube.com/watch?v=LMNoxPgQBP8" className={link}>
                Mentoring
              </a>{" "}
              &{" "}
              <a href="https://youtu.be/87C9bkJSkPI?si=ELsDbuVis06sonLY" className={link}>
                Consulting
              </a>{" "}
              + Daily Live Training by Kumar K Sir (SDE @ Amazon)
            </li>
            <li className={item}>
              With hours of personalized 1-1 mentoring, Kumar K Sir works
              directly on your individual challenges — helping many students land
              high-paying tech offers.
            </li>
            <li className={item}>{data.ul4}</li>
            <li className={item}>
              Review of{" "}
              <a href="https://youtu.be/wuRmNNpYGMg?si=bHIe-eh9zLZ_jAqE" className={link} target="_blank" rel="noopener noreferrer">
                Live DSA Classes
              </a>{" "}
              by Kumar K Sir -{" "}
              <a href="https://www.linkedin.com/posts/komal-maurya-660ab3293_dsa-treedp-rerooting-ugcPost-7439965039094124544-oIES" className={link} target="_blank" rel="noopener noreferrer">
                Review 1
              </a>{" "}
              |{" "}
              <a href="https://www.linkedin.com/posts/mradul-singh-tawar-44ab90250_dynamicprogramming-dp-algorithms-ugcPost-7447584731594178562-lHes?utm_source=share&utm_medium=member_desktop&rcm=ACoAADB1e44BA43UYjFx2BwtGFrtyTJFuENef5c" className={link} target="_blank" rel="noopener noreferrer">
                Review 2
              </a>
            </li>
            <li className={item}>
              Comprehensive Coverage of All DSA Patterns + Topics + New Tricks
              as per recent trend of 2026 Online Assessments and Technical
              Interviews of top product based companies.
            </li>
            <li className={item}>
              System Design -{" "}
              <a href="https://youtu.be/T2qjS2uD-EI?si=64P6oLU3AL1Q1yXM" className={link}>
                Example1
              </a>{" "}
              <a href="https://youtu.be/dtRsscVAEyo?si=cZkzDogc_cTmy5-Y" className={`${link} ml-2`}>
                Example2
              </a>{" "}
              <a href="https://youtu.be/fCE0O16NazE?si=wYQX83JKq-vSgZCf" className={`${link} ml-2`}>
                Example3
              </a>
            </li>
            <li className={item}>
              Low Level Design -{" "}
              <a href="https://youtu.be/hPD9x_Ps-MU?si=3_PwKhFB5h58g923" className={link}>
                Example
              </a>
            </li>
            <li className={item}>
              Competitive Programming -{" "}
              <a href="http://youtube.com/watch?v=qluJsoVZ9ZM&lc=UgwZ7SA0Ex2u9aqUz4t4AaABAg" className={link}>
                Example
              </a>
            </li>
            <li className={item}>
              Mock Interview -{" "}
              <a href="https://www.youtube.com/watch?v=o4I5YTBoR8o" className={link}>
                Example
              </a>
            </li>
            <li className={item}>
              Each day a student cracks{" "}
              <a href="https://www.linkedin.com/feed/update/urn:li:activity:7437168456405401600/" className={link} target="_blank" rel="noopener noreferrer">
                20+ LPA SDE offer
              </a>{" "}
              in our program!
            </li>
          </ul>

          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 md:p-10">
            <div className="space-y-5 text-[17px] font-semibold">
              <p>
                Price for December Cohort :
                <span className="ml-3 text-2xl font-extrabold text-red-800">₹10000</span>
              </p>
              <p>
                Winter Offer valid(till 18th Dec) on December Cohort : :
                <del className="ml-3 text-[22px] text-gray-500">₹ 10000</del>
                <span className="ml-3 text-4xl font-extrabold">₹ 3300</span>
              </p>
              <p>
                500+ Recent Job Referrals given to Cohort Students :
                <a href="https://www.youtube.com/@kumarkdsa/posts" className={`${link} ml-3 font-extrabold`}>
                  Referrals
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                aria-label="contact"
                href="https://docs.google.com/forms/d/1t_Po_G3jdI6D1xfOGyPvSQeyE7fdmlW7MD-WLCr_n2Y/edit"
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border-red-700 bg-red-700 text-white hover:bg-red-800`}
              >
                {data.button}
              </a>
              <Link to="/achiver" className={plainButton}>
                Recent 500 selections (20+LPA)
              </Link>
              <a
                aria-label="WhatsApp"
                href="https://wa.me/919798316854"
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border-green-700 bg-white text-green-800 hover:bg-green-700 hover:text-white`}
              >
                WhatsApp Call 📞
              </a>
              <a aria-label="program" href="Details/" target="_blank" rel="noopener noreferrer" className={plainButton}>
                Program Details
              </a>
              <a
                aria-label="whatsapp"
                href="https://api.whatsapp.com/send/?phone=918433719235&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className={plainButton}
              >
                {data.button1}
              </a>
              <a
                aria-label="course"
                href="https://drive.google.com/file/d/1FG_ovSM5tvQ1lJBLSTgQB-pLW7NPlo_E/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={plainButton}
              >
                {data.butt2}
              </a>
            </div>
          </div>
        </section>
      </div>

      <Suspense fallback={<></>}>
        <CourseComparison />
        <RecPage1 />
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