import { useEffect, useRef, useState } from 'react';
import ProductIcon from './ProductIcon.jsx';
import { getVideoUrl } from '../lib/media.js';
import { work } from '../data/content.js';

/**
 * One portfolio video.
 * - Plays the MP4 found at src/assets/videos/<file> automatically.
 * - If it isn't there yet, shows a placeholder with a "Preview a local MP4" picker
 *   so you can test a file straight from your computer (preview only, not saved).
 */
export default function VideoCard({ video }) {
  const builtUrl = getVideoUrl(video.file);
  const [localUrl, setLocalUrl] = useState(null);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);
  const inputId = `file-${video.id}`;
  const src = builtUrl ?? localUrl;

  // Free the temporary preview URL when it changes or the card unmounts.
  useEffect(() => {
    return () => {
      if (localUrl) URL.revokeObjectURL(localUrl);
    };
  }, [localUrl]);

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPlaying(false);
    setLocalUrl(URL.createObjectURL(file));
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) el.play();
    else el.pause();
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-blush-200 via-blush-100 to-beige shadow-soft transition duration-500 group-hover:-translate-y-1 group-hover:shadow-lift">
        {src ? (
          <>
            <video
              ref={videoRef}
              key={src}
              src={src}
              className="h-full w-full object-cover"
              controls={playing}
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => videoRef.current && !videoRef.current.ended && setPlaying(false)}
              onEnded={() => setPlaying(false)}
              aria-label={`${video.brand} ${video.product} sample video`}
            />
            {!playing && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-cocoa/10 transition hover:bg-cocoa/20"
                aria-label={`Play ${video.brand} ${video.product}`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ivory/90 text-cocoa shadow-soft">
                  <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-5 text-center">
            <ProductIcon type={video.icon} className="h-32 w-32" />
            <p className="mt-5 font-display text-xl text-cocoa">Video coming soon</p>
            <p className="mt-2 text-xs leading-relaxed text-cocoa/70">
              Add <span className="font-normal text-cocoa">{video.file}</span> to
              <br />
              <span className="font-normal text-cocoa">src/assets/videos/</span>
            </p>
            <label
              htmlFor={inputId}
              className="mt-5 cursor-pointer rounded-full border border-cocoa/30 px-4 py-2 text-xs tracking-wide text-cocoa transition hover:border-cocoa hover:bg-ivory/70 focus-within:ring-2 focus-within:ring-cocoa"
            >
              Preview a local MP4
              <input id={inputId} type="file" accept="video/mp4,video/*" className="sr-only" onChange={handleFile} />
            </label>
          </div>
        )}

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-mocha backdrop-blur">
          {work.badge}
        </span>
      </div>

      <div className="mt-5 px-1">
        <p className="eyebrow">{video.brand}</p>
        <h3 className="mt-1 font-display text-2xl leading-snug text-cocoa">{video.product}</h3>
      </div>
    </article>
  );
}
