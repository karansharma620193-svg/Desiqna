import React, { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  Target,
  Clock,
  RefreshCw,
  Users,
  MessageCircle,
  ArrowRight,
  Briefcase,
} from "lucide-react";

const Section = lazy(() => import("./components/section"));
const LowerFeature = lazy(() => import("./components/LowerFeature"));
const LowerTestimonial = lazy(() => import("./components/LowerTestimonial"));
const VideoGallery = lazy(() => import("../VideoGallery/VideoGallery"));
const VideoGallerys = lazy(() => import("../Selection/VideoGallery"));

const WHATSAPP_URL = "https://wa.me/918879355057";

const points = [
  {
    icon: Target,
    title: "Hard, Unseen Problems",
    text: "We train for the online test and interview DSA problems top tech companies in India actually ask.",
  },
  {
    icon: Clock,
    title: "850 Hour Course",
    text: "A complete DSA + OA + CP program that takes you from basics to company-level problems.",
  },
  {
    icon: RefreshCw,
    title: "Updated Every Month",
    text: "New content and training added monthly, based on recent trends in online tests and interviews.",
  },
  {
    icon: Users,
    title: "1-1 Mentoring + Live Classes",
    text: "Personalized guidance together with daily live training, so you are never stuck alone.",
  },
  {
  icon: Briefcase,
  title: "200+ Off-Campus Referrals",
  text: "Get access to 200+ off-campus referral opportunities to boost your chances of landing interviews at top companies.",
},
];

/* Fade + slide up when a block scrolls into view */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

function Lower() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-red-500"
        style={{ scaleX: progress }}
      />

      <Suspense fallback={<div className="min-h-[40vh]" />}>
        <div className="relative flex flex-col items-center justify-center overflow-x-hidden bg-gradient-to-r from-yellow-100 to-red-50 pb-10">
          <div className="flex w-full max-w-[80rem] flex-col items-center justify-center px-4 pt-12 sm:px-6">
            {/* Intro section */}
            <Reveal className="w-full">
              <Section />
            </Reveal>

            {/* Why join */}
            <div className="mb-24 mt-16 flex w-full flex-col items-center justify-center">
              <Reveal>
                <h1 className="text-center text-xl font-bold text-slate-500 sm:text-2xl lg:text-3xl">
                  Why Join Our Personalized 1-1
                  <br />{" "}
                  <span className="text-black">
                    Mentoring + Daily Live Training Program?
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="mx-auto mb-4 mt-6 max-w-4xl px-2 text-center text-base text-slate-500 lg:text-2xl">
                  Only We Train For{" "}
                  <span className="font-bold text-red-500">
                    Hard Unseen Online Test + Interview DSA
                  </span>{" "}
                  Problems of Top Tech Companies in India.
                </p>
              </Reveal>

              {/* Scannable key points */}
              <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {points.map(({ icon: Icon, title, text }, i) => (
                  <motion.div
                    key={title}
                    initial={reduce ? false : { opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                    whileHover={{ y: -8 }}
                    className="group rounded-2xl border border-red-100 bg-white/80 p-6 text-center shadow-md backdrop-blur transition-shadow duration-300 hover:border-red-300 hover:shadow-xl"
                  >
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500 transition duration-300 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white">
                      <Icon size={26} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <Reveal delay={0.1}>
                <p className="mx-auto mb-8 mt-10 max-w-4xl px-2 text-center text-base text-slate-500 lg:text-xl">
                  Our 850 hour DSA + OA + CP course gets updated on monthly
                  basis with more content and training according to the recent
                  trends of DSA problems being asked in company online test +
                  interviews; that’s why it is the best course in the country
                </p>
              </Reveal>

              {/* Call to action */}
              <Reveal className="mb-12 flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg bg-red-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-200 transition duration-200 hover:-translate-y-0.5 hover:bg-red-600"
                >
                  <MessageCircle size={18} />
                  Talk to Us on WhatsApp
                </a>
                <Link
                  to="/Curriculum"
                  className="group inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-7 py-3.5 text-sm font-semibold text-red-600 transition duration-200 hover:-translate-y-0.5 hover:bg-red-50"
                >
                  View Curriculum
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>

              <Reveal className="w-full">
                <VideoGallerys />
              </Reveal>
            </div>

            {/* Video gallery */}
            <Reveal className="w-full">
              <VideoGallery />
            </Reveal>
          </div>

          {/* Features */}
          <Reveal className="mt-10 w-full pb-5">
            <LowerFeature />
          </Reveal>

          {/* Testimonials */}
          <Reveal className="w-full">
            <LowerTestimonial />
          </Reveal>
        </div>
      </Suspense>
    </>
  );
}

export default Lower;