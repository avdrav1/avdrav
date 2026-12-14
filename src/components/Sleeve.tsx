import type { Release } from "../data/catalog";
import { gatefoldHref } from "../route";
import { plural } from "../format";
import Cover from "./Cover";

/** The 6px ink line every sleeve stands on. */
export const ShelfLine = () => <div aria-hidden="true" className="-mx-3 mb-4 mt-3 h-[6px] bg-ink" />;

export default function Sleeve({ release, eager }: { release: Release; eager?: boolean }) {
  const href = gatefoldHref(release.slug);
  return (
    <div className="flex min-w-0 flex-col">
      <a href={href} tabIndex={-1} aria-hidden="true" className="block">
        <Cover release={release} eager={eager} />
      </a>
      <ShelfLine />
      <h2 className="font-display text-[32px] leading-[1.1]">{release.title}</h2>
      <p className="mt-1.5 text-ink-soft">{release.kind} · {release.year} · {plural(release.tracks.length, "track")}</p>
      <a href={href} className="label self-start py-3" aria-label={`Open the gatefold for ${release.title}`}>Open the gatefold</a>
    </div>
  );
}
