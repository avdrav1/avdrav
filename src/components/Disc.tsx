import type { Release } from "../data/catalog";
import { gatefoldHref } from "../route";

/** A single as a black 45 with the year on the label. */
export default function Disc({ release }: { release: Release }) {
  return (
    <a href={gatefoldHref(release.slug)} className="group flex min-w-0 flex-col gap-3 text-ink no-underline hover:text-red">
      <span aria-hidden="true" className="flex aspect-square w-full items-center justify-center rounded-full bg-ink">
        <span className="flex aspect-square w-[42%] items-center justify-center rounded-full bg-paper font-display text-[clamp(18px,5vw,24px)] leading-none text-ink">{release.year}</span>
      </span>
      <span className="font-display text-2xl leading-[1.15] underline decoration-1 underline-offset-4">{release.title}</span>
    </a>
  );
}
