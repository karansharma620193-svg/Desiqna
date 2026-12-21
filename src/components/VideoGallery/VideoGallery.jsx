import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";

const videoIds = [
  "tRddj5uBAHs",
  "v6tOS9Lf2VQ",
  "QUfiCT9RyGk",
  "vky0RHci1Oc",
  "Af0rakBI7RE",
  "2fQEiI2x9RM",
];

/* Shows a thumbnail first; loads the YouTube player only after a click. */
function VideoCard({ id, index }) {
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index, 2) * 0.1, ease: "easeOut" }}
      whileHover={playing ? undefined : { y: -6 }}
      data-card
      className="group relative aspect-video w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl bg-black shadow-lg ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-2xl sm:w-[60%] md:w-[45%] lg:w-[31%]"
    >
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
          title={`DSA class video ${index + 1}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play DSA class video ${index + 1}`}
          className="relative h-full w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-red-500"
        >
          <img
            src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
            alt={`DSA class video ${index + 1} thumbnail`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <span className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/10" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="relative flex h-16 w-16 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-40" />
              <motion.span
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-600 shadow-xl"
              >
                <svg viewBox="0 0 24 24" fill="white" className="ml-1 h-7 w-7" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.span>
            </span>
          </span>
        </button>
      )}
    </motion.div>
  );
}

const ArrowButton = ({ direction, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={direction === "left" ? "Previous videos" : "Next videos"}
    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-red-600 shadow-md ring-1 ring-black/10 transition hover:scale-110 hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:bg-white disabled:hover:text-red-600"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={direction === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
      />
    </svg>
  </button>
);

function VideoGallery() {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 5);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="flex w-full flex-col items-center justify-center pb-10">
      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-7 text-center font-sans text-2xl font-bold sm:text-3xl md:text-5xl"
      >
        Take A Glimpse of Our DSA Class <br /> Taught by{" "}
        <span className="relative inline-block text-red-600">
          Kumar K Sir
          <motion.span
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded bg-red-600"
          />
        </span>
      </motion.h1>

      {/* Horizontal scrolling track */}
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {videoIds.map((id, index) => (
          <VideoCard key={id} id={id} index={index} />
        ))}
      </div>

      {/* Arrow controls */}
      <div className="mt-2 flex items-center gap-4">
        <ArrowButton direction="left" onClick={() => scrollByCard(-1)} disabled={!canLeft} />
        <span className="text-sm font-medium text-slate-500">Swipe or use arrows</span>
        <ArrowButton direction="right" onClick={() => scrollByCard(1)} disabled={!canRight} />
      </div>
    </div>
  );
}

export default VideoGallery;