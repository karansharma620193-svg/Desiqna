import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Download,
  Share2,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Check,
  ExternalLink,
  MessageCircle,
  Youtube,
} from "lucide-react";

const CHANNEL_URL = "https://www.youtube.com/@kumarkdsa";
const WHATSAPP_URL = "https://wa.me/918879355057";
const SLIDE_MS = 6000; // time on each image slide
const VIDEO_MAX_MS = 185000; // safety limit (Shorts can be up to 3 minutes)

/*
  HOW TO ADD MORE
  ---------------
  YouTube Short (ID is the part after youtube.com/shorts/):
     short(8, "XXXXXXXXXXX", { title: "...", description: "..." }),
  Screenshot / chat proof:
     { id: 20, type: "image", url: "https://...", alt: "...", title: "...",
       description: "...", filename: "x.jpg" }
*/

// Builds a YouTube Short slide
const short = (id, videoId, extra = {}) => ({
  id,
  type: "youtube",
  videoId,
  title: "Student Success Story",
  description: "Watch this success story.",
  ...extra,
});

const mediaData = [
  short(1, "W0lWXMxMbfM", {
    title: "Success Story: How I Got Referred",
    description: "Watch this inspiring journey of getting a referral.",
  }),
  short(2, "bvShzG1T0Rs", {
    title: "Tips for Getting Tech Referrals",
    description: "Expert advice on landing referrals at top tech companies.",
  }),
  short(3, "kMS5bkmucbg"),
  short(4, "m_NnIn1bxwA"),
  short(5, "UFNJ9ebrJmQ"),
  short(6, "99ZJpayRRgU"),
  short(7, "UO8DRsTM4CI"),
];

const thumbFor = (m) =>
  m.type === "youtube" ? `https://img.youtube.com/vi/${m.videoId}/hqdefault.jpg` : m.url;

const labelFor = (m) => (m.type === "youtube" ? "VIDEO" : "CHAT PROOF");

const badgeColor = (m) =>
  m.type === "image" ? "bg-slate-800 text-white" : "bg-red-500 text-white";

const MediaCarousel = () => {
  const reduce = useReducedMotion();
  const [[index, direction], setSlide] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [copied, setCopied] = useState(false);
  const iframeRef = useRef(null);

  const total = mediaData.length;
  const current = mediaData[index];

  const paginate = useCallback(
    (dir) => {
      setSlide(([i]) => [(i + dir + total) % total, dir]);
    },
    [total]
  );

  // Manual navigation never turns autoplay off, it just restarts the timer
  const goTo = (i) => {
    setSlide(([prev]) => [i, i > prev ? 1 : -1]);
  };

  // Image slides: advance after SLIDE_MS
  useEffect(() => {
    if (!isAutoPlaying || total < 2 || current.type === "youtube") return;
    const t = setTimeout(() => paginate(1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, isAutoPlaying, total, current.type, paginate]);

  // Video slides: advance when the video ends (YouTube player messages),
  // with a safety timeout in case the "ended" message never arrives
  useEffect(() => {
    if (!isAutoPlaying || total < 2 || current.type !== "youtube") return;

    const onMessage = (e) => {
      const frame = iframeRef.current;
      if (!frame || e.source !== frame.contentWindow) return;
      let data = e.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const ended =
        (data?.event === "onStateChange" && data.info === 0) ||
        (data?.event === "infoDelivery" && data.info?.playerState === 0);
      if (ended) paginate(1);
    };

    window.addEventListener("message", onMessage);
    const fallback = setTimeout(() => paginate(1), VIDEO_MAX_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(fallback);
    };
  }, [index, isAutoPlaying, total, current.type, paginate]);

  // Tell the YouTube player we want to receive its state events
  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
    win.postMessage(
      JSON.stringify({ event: "command", func: "addEventListener", args: ["onStateChange"] }),
      "*"
    );
  };

  // Keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  const externalUrl =
    current.type === "youtube" ? `https://youtube.com/shorts/${current.videoId}` : null;

  const handleDownload = () => {
    if (current.type === "image") {
      const link = document.createElement("a");
      link.href = current.url;
      link.download = current.filename || "referral.jpg";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(externalUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleShare = async () => {
    const shareUrl = externalUrl || window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: current.title,
          text: current.description || current.alt,
          url: shareUrl,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const variants = {
    enter: (d) => ({ opacity: 0, x: reduce ? 0 : d > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: reduce ? 0 : d > 0 ? -80 : 80 }),
  };

  const actionBtn =
    "inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600";

  return (
    <section className="bg-gradient-to-r from-yellow-100 to-red-50 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-red-500">
            Beyond the course
          </p>
          <h2 className="mt-2 text-3xl font-bold uppercase text-gray-700 sm:text-4xl">
            We Provide Referral Support
          </h2>
          <p className="mt-3 text-base text-slate-500 sm:text-lg">
            See real referral stories from our students, and follow our channel
            for new ones every week.
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-xl"
        >
          {/* Progress bar (image slides only) */}
          <div className="h-1 w-full bg-red-50">
            {isAutoPlaying && current.type !== "youtube" && total > 1 && (
              <motion.div
                key={index}
                className="h-full bg-red-500"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
              />
            )}
          </div>

          <div className="grid md:grid-cols-5">
            {/* Info panel */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeColor(current)}`}>
                    {labelFor(current)}
                  </span>
                  {current.company && (
                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-slate-800">
                      {current.company}
                    </span>
                  )}
                  {current.package && (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      {current.package}
                    </span>
                  )}
                  <span className="ml-auto text-sm font-medium text-slate-400">
                    {index + 1} / {total}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-900">
                      {current.title}
                    </h3>
                    <p className="mt-2 text-slate-500">
                      {current.description || current.alt}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={handleDownload} className={actionBtn}>
                  {current.type === "image" ? (
                    <>
                      <Download size={16} /> Download
                    </>
                  ) : (
                    <>
                      <ExternalLink size={16} /> Watch on YouTube
                    </>
                  )}
                </button>
                <button type="button" onClick={handleShare} className={actionBtn}>
                  {copied ? <Check size={16} /> : <Share2 size={16} />}
                  {copied ? "Link copied" : "Share"}
                </button>
                {total > 1 && (
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((v) => !v)}
                    aria-label={isAutoPlaying ? "Pause auto-play" : "Resume auto-play"}
                    className={actionBtn}
                  >
                    {isAutoPlaying ? <Pause size={16} /> : <Play size={16} />}
                    {isAutoPlaying ? "Pause" : "Auto-play"}
                  </button>
                )}
              </div>
            </div>

            {/* Media stage */}
            <div className="relative bg-slate-900 md:col-span-3">
              <div className="relative flex h-[26rem] items-center justify-center overflow-hidden sm:h-[30rem]">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={current.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    drag={total > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -80) paginate(1);
                      else if (info.offset.x > 80) paginate(-1);
                    }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {current.type === "image" && (
                      <img
                        src={current.url}
                        alt={current.alt}
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    )}

                    {current.type === "youtube" && (
                      <div className="aspect-[9/16] h-full">
                        {/* Autoplays muted (browsers block autoplay with sound) */}
                        <iframe
                          ref={iframeRef}
                          onLoad={handleIframeLoad}
                          src={`https://www.youtube.com/embed/${current.videoId}?autoplay=1&mute=1&playsinline=1&enablejsapi=1&rel=0`}
                          title={current.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full"
                        />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Arrows */}
                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => paginate(-1)}
                      aria-label="Previous"
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-red-600 shadow-lg transition hover:scale-110 hover:bg-red-600 hover:text-white"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => paginate(1)}
                      aria-label="Next"
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-red-600 shadow-lg transition hover:scale-110 hover:bg-red-600 hover:text-white"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Thumbnail strip */}
          {total > 1 && (
            <div className="flex gap-3 overflow-x-auto border-t border-slate-100 bg-slate-50 p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {mediaData.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${m.title} (${i + 1})`}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                    i === index
                      ? "ring-red-500"
                      : "opacity-70 ring-transparent hover:opacity-100"
                  }`}
                >
                  <img src={thumbFor(m)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  {m.type === "youtube" && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <Play size={16} className="text-white" fill="white" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Channel CTA */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-red-100 bg-white/80 p-6 text-center shadow-md backdrop-blur sm:flex-row sm:text-left"
        >
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              More referral success stories on our channel
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              We regularly share student achievements and referral wins on
              YouTube.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-600"
            >
              <Youtube size={18} />
              Visit Our YouTube Channel
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition hover:-translate-y-0.5 hover:bg-red-50"
            >
              <MessageCircle size={18} />
              Ask About Referrals
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MediaCarousel;