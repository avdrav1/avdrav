import { useEffect, useRef } from "react";
import { usePlayer } from "../player";
import { videoUrl } from "../data/catalog";

/** The persistent player bar: a strip of paper over a YouTube embed. */
export default function Player() {
  const { now, stop } = usePlayer();
  const bar = useRef<HTMLDivElement>(null);

  // Keep the page clear of the bar, whatever height it lands at.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const fit = () => { document.body.style.paddingBottom = `${el.offsetHeight}px`; };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => { watch.disconnect(); document.body.style.paddingBottom = ""; };
  }, [now]);

  if (!now) return null;
  return (
    <div ref={bar} className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-paper" role="region" aria-label="Now playing">
      <div className="page flex flex-col gap-x-6 gap-y-2 py-3 sm:flex-row sm:items-center">
        <iframe
          key={now.videoId}
          className="aspect-video max-h-[200px] w-full border-2 border-ink bg-ink sm:w-[320px] sm:shrink-0"
          src={`https://www.youtube-nocookie.com/embed/${now.videoId}?autoplay=1&rel=0`}
          title={`${now.title} on YouTube`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <div className="flex min-w-0 flex-1 items-center gap-x-6">
          <div className="min-w-0 flex-1">
            <p className="label text-ink-soft">Now playing</p>
            <p className="truncate font-medium">{now.title}</p>
            <p className="truncate text-ink-soft">{now.from}</p>
          </div>
          <a className="label hidden py-3 text-ink min-[480px]:block" href={videoUrl(now.videoId)} target="_blank" rel="noopener">Open on YouTube</a>
          <button type="button" className="btn btn-outline" onClick={stop}>Close</button>
        </div>
      </div>
    </div>
  );
}
