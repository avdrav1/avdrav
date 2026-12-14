import type { Release } from "../data/catalog";
import { gatefoldHref } from "../route";
import { pad2 } from "../format";

/** The release's tracks. The current one is inverted; the rest link to their notes. */
export default function TrackList({ release, current }: { release: Release; current: number }) {
  const last = release.tracks.length;
  return (
    <div>
      <p className="label mb-2 text-ink-soft">{release.title} · {release.kind} · {release.year}</p>
      <ol className="border-t border-ink">
        {release.tracks.map((t, i) => {
          const n = i + 1;
          const rule = n === last ? "border-ink" : "border-rule-soft";
          return n === current ? (
            <li key={t.videoId} aria-current="page" className="flex gap-4 border-b border-ink bg-ink px-2.5 py-2 text-paper">
              <span>{pad2(n)}</span><span>{t.title}</span>
            </li>
          ) : (
            <li key={t.videoId} className={`border-b ${rule}`}>
              <a href={gatefoldHref(release.slug, n)} className="flex gap-4 py-2 text-ink no-underline hover:text-red">
                <span className="text-ink-soft">{pad2(n)}</span><span className="underline decoration-1 underline-offset-[3px]">{t.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
