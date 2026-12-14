import { singles } from "../data/catalog";
import { plural, yearSpan } from "../format";
import { ShelfLine } from "./Sleeve";

/** The last sleeve on the shelf: a drawn 45 that jumps to the singles. */
export default function SinglesTile() {
  const count = plural(singles.length, "song");
  return (
    <div className="flex min-w-0 flex-col">
      <a href="#singles" aria-label={`Singles, ${count}`} className="flex aspect-square w-full items-center justify-center border-2 border-ink bg-blue no-underline">
        <span className="flex aspect-square w-[78%] items-center justify-center rounded-full bg-ink">
          <span className="flex aspect-square w-[40%] items-center justify-center rounded-full bg-paper font-display text-[44px] leading-none text-ink">45</span>
        </span>
      </a>
      <ShelfLine />
      <h2 className="font-display text-[32px] leading-[1.1]">Singles</h2>
      <p className="mt-1.5 text-ink-soft">{yearSpan(singles.map((s) => s.year))} · {count}</p>
      <a href="#singles" className="label self-start py-3">See the 45s</a>
    </div>
  );
}
