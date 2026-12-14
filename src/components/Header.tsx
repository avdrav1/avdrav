import { shelfHref } from "../route";

export default function Header({ onShelf }: { onShelf: boolean }) {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-b-2 border-ink py-7">
      <a href={shelfHref()} className="font-display text-[34px] leading-none text-ink no-underline hover:text-ink">Avdrav</a>
      {onShelf ? (
        <nav aria-label="Site" className="label flex flex-wrap gap-x-7 gap-y-2">
          <a href="#shelf" className="py-3 text-ink">Records</a>
          <a href="#singles" className="py-3 text-ink">Singles</a>
          <a href="#about" className="py-3 text-ink">About</a>
        </nav>
      ) : (
        <a href={shelfHref()} className="label py-3 text-ink">Back to the shelf</a>
      )}
    </header>
  );
}
