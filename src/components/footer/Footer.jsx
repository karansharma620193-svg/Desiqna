import { useEffect, useState } from "react";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  ExternalLink,
  ArrowUp,
  MessageCircle,
  ArrowRight,
  Users,
  Video,
  Clock,
  RefreshCw,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const socialLinks = [
  { href: "https://www.facebook.com/company/desiqna/", icon: Facebook, color: "#1877f2", label: "Facebook" },
  { href: "https://www.linkedin.com/company/desiqna/", icon: Linkedin, color: "#0a66c2", label: "LinkedIn" },
  { href: "https://www.instagram.com/desiqna_official/", icon: Instagram, color: "#e4405f", label: "Instagram" },
  { href: "https://youtu.be/0S7WMSpR36o?si=JcdnYirmqJBJbigg", icon: Youtube, color: "#ff0000", label: "YouTube" },
];

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/Curriculum", label: "Curriculum" },
  { to: "/achiver", label: "Top Achievers" },
  { to: "/Details", label: "Details" },
];

const policyLinks = [
  { href: "https://www.desiqna.in/refund-policy", label: "Refund Policy" },
  { href: "https://www.desiqna.in/copyright-policy", label: "Copyright Policy" },
];

const highlights = [
  { icon: Users, title: "1-1 Mentoring", text: "Personalized guidance" },
  { icon: Video, title: "Daily Live Classes", text: "Learn with Kumar K Sir" },
  { icon: Clock, title: "850 Hour Course", text: "DSA + OA + CP" },
  { icon: RefreshCw, title: "Updated Monthly", text: "Based on recent trends" },
  {
  icon: Briefcase,
  title: "200+ Off-Campus Referrals",
  text: "Get access to 200+ off-campus referral opportunities to boost your chances of landing interviews at top companies.",
},
];

const WHATSAPP_URL = "https://wa.me/918879355057";

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <footer className="relative w-full overflow-hidden border-t border-slate-200 bg-gradient-to-br from-gray-50 to-white text-slate-600">
        {/* Top accent line */}
        {/* Soft background glows */}
        <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-yellow-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-red-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          {/* CTA card */}
          <Reveal>
            <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-red-500 to-red-600 p-6 shadow-xl shadow-red-200 sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-300/30 blur-2xl" />
              <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Have questions? Let&apos;s talk.
                  </h3>
                  <p className="mt-1 text-sm text-red-50">
                    Message us on WhatsApp to know about the program, batches,
                    and how to get started.
                  </p>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-red-600 shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-yellow-50"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Program highlights */}
          <Reveal delay={0.1}>
            <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">
                      {title}
                    </span>
                    <span className="block text-xs text-slate-500">{text}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Main grid */}
          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {/* Brand + social */}
              <div className="space-y-6 lg:col-span-2">
                <Link to="/" className="group inline-flex items-center">
                  <span className="rounded-lg bg-red-500 p-2 shadow-md transition duration-300 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-red-300">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 50 56"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-white"
                      aria-hidden="true"
                    >
                      <path d="M25 0L50 14V42L25 56L0 42V14L25 0Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="ml-3 text-2xl font-bold uppercase italic tracking-wide text-red-500">
                    Desiqna
                  </span>
                </Link>

                <p className="max-w-md text-sm leading-relaxed text-slate-600">
                  Personalized 1-1 mentoring and daily live training in DSA,
                  online assessments, and competitive programming, built to help
                  you prepare for top tech company interviews.
                </p>

                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-900">
                    Connect With Us
                  </h4>
                  <div className="flex items-center gap-3">
                    {socialLinks.map(({ href, icon: Icon, color, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        style={{ "--brand": color, color }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--brand)] hover:!text-white hover:shadow-lg hover:ring-transparent"
                      >
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Explore */}
              <div>
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
                  Explore
                </h4>
                <ul className="space-y-3">
                  {exploreLinks.map(({ to, label }) => (
                    <li key={label}>
                      <Link
                        to={to}
                        onClick={scrollToTop}
                        className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors duration-200 hover:text-red-600"
                      >
                        <span className="h-px w-0 bg-red-500 transition-all duration-200 group-hover:w-4" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick links */}
              <div>
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {policyLinks.map(({ href, label }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors duration-200 hover:text-red-600"
                      >
                        <span className="h-px w-0 bg-red-500 transition-all duration-200 group-hover:w-4" />
                        {label}
                        <ExternalLink
                          size={13}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-8 md:flex-row">
            <p className="text-center text-sm text-slate-500 md:text-left">
              © 2026{" "}
              <span className="font-semibold text-slate-800">DesiQna</span>. All
              rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Made with <span className="text-red-500">♥</span> by{" "}
              <span className="font-medium text-slate-800">Coding Ditto</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating buttons (always reachable while scrolling) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              key="top"
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-red-600 shadow-lg ring-1 ring-slate-200 transition hover:bg-red-600 hover:text-white"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group flex items-center overflow-hidden rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:shadow-2xl"
        >
          <span className="flex h-14 w-14 items-center justify-center">
            <MessageCircle size={26} />
          </span>
          <span className="max-w-0 whitespace-nowrap pr-0 text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[8rem] group-hover:pr-5 group-hover:opacity-100">
            Chat with us
          </span>
        </a>
      </div>
    </>
  );
}

export default Footer;