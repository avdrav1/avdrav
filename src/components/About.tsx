import { bio, PLATFORMS } from "../data/catalog";

export default function About() {
  return (
    <section id="about" className="flex flex-wrap gap-x-[72px] gap-y-8 border-t-2 border-ink pb-16 pt-14">
      <div className="min-w-0 flex-[2_1_420px]">
        <h2 className="label mb-3 font-normal text-ink-soft">About</h2>
        <p className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.25]">{bio[2]}</p>
      </div>
      <div className="flex flex-[1_1_220px] flex-col gap-1">
        <h2 className="label mb-2 font-normal text-ink-soft">Listen</h2>
        <a href={PLATFORMS.youtube} target="_blank" rel="noopener" className="self-start py-2.5">YouTube</a>
        <a href={PLATFORMS.spotify} target="_blank" rel="noopener" className="self-start py-2.5">Spotify</a>
        <a href={PLATFORMS.apple} target="_blank" rel="noopener" className="self-start py-2.5">Apple Music</a>
      </div>
    </section>
  );
}
