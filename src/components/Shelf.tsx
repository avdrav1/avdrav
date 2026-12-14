import { albumsAndEps, releases, singles } from "../data/catalog";
import { capitalize, numberWord, yearSpan } from "../format";
import Sleeve from "./Sleeve";
import SinglesTile from "./SinglesTile";
import Disc from "./Disc";
import About from "./About";

export default function Shelf() {
  const count = releases.length;
  return (
    <main>
      <section className="pb-11 pt-14">
        <p className="label mb-3.5 text-ink-soft">Mantra pop · Philadelphia · {yearSpan(releases.map((r) => r.year))}</p>
        <h1 className="font-display text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.01em]">
          {capitalize(numberWord(count))} {count === 1 ? "record" : "records"} on the shelf.
        </h1>
        <p className="mt-[18px] max-w-[560px]">Pick a sleeve. It opens to the track list on one side and the notes on the other.</p>
      </section>

      <section id="shelf" aria-label="Records" className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-x-6 gap-y-12 pb-6">
        {albumsAndEps.map((r, i) => <Sleeve key={r.slug} release={r} eager={i < 3} />)}
        <SinglesTile />
      </section>

      <section id="singles" className="mt-10 border-t-2 border-ink pb-12 pt-16">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="font-display text-[clamp(40px,5vw,64px)] leading-none">The 45s</h2>
          <p className="text-ink-soft">{capitalize(numberWord(singles.length))} {singles.length === 1 ? "single" : "singles"}, newest first. Each plays on YouTube.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))]">
          {singles.map((s) => <Disc key={s.slug} release={s} />)}
        </div>
      </section>

      <About />
    </main>
  );
}
