import { useEffect, useState } from "react";
import { releaseArt, releases, type Release } from "../data/catalog";

const TINTS = ["#D8C9A8", "#C9D0C0", "#D9BFAE", "#BFC8D6", "#D6CFA0"];

/** Square sleeve art: the cover file, then the YouTube thumbnail, then a tinted placeholder. */
export default function Cover({ release, eager = false }: { release: Release; eager?: boolean }) {
  const sources = [release.cover, releaseArt(release)].filter((s): s is string => Boolean(s));
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [release.slug]);

  const src = sources[step];
  const tint = TINTS[Math.max(0, releases.indexOf(release)) % TINTS.length];

  return (
    <div className="flex aspect-square w-full items-center justify-center border-2 border-ink" style={{ background: tint }}>
      {src ? (
        <img
          key={src}
          src={src}
          alt={`${release.title} cover`}
          width={1000}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setStep((s) => s + 1)}
          className="block h-full w-full object-cover"
        />
      ) : (
        <span className="label px-4 text-center text-ink">{release.title}</span>
      )}
    </div>
  );
}
