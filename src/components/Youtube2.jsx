import React, { useState } from "react";

const YouTubeEmbed2 = () => {
  const [play, setPlay] = useState(false);

  return (
    <div className="flex justify-center items-center py-6 px-4">
      <div className="w-full max-w-full sm:max-w-3xl aspect-video rounded-2xl overflow-hidden shadow-lg relative">
        {!play ? (
          <div
            className="w-full h-full cursor-pointer relative"
            onClick={() => setPlay(true)}
            role="button"
            aria-label="Play video"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setPlay(true);
            }}
          >
            <img
              src="./Photo/thumbnail.jpg"
              alt="Video Preview"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-30">
              <button
                className="flex items-center justify-center bg-white/95 text-red-600 rounded-full p-3 sm:p-4 shadow-lg transform transition-transform active:scale-95"
                aria-label="Play"
              >
                <span className="text-xl sm:text-2xl font-bold">▶</span>
              </button>
            </div>
          </div>
        ) : (
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/o6_83S6GGMM?si=DeK9p8GfbV6zoYpP"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default YouTubeEmbed2;